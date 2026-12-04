using System.Globalization;
using System.Security.Claims;
using System.Threading.RateLimiting;
using Microsoft.AspNetCore.Antiforgery;
using Microsoft.AspNetCore.Authentication;
using Microsoft.AspNetCore.Authentication.Cookies;
using Microsoft.AspNetCore.Components.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using StaySphere.Application;
using StaySphere.Components;
using StaySphere.Infrastructure;

var builder = WebApplication.CreateBuilder(args);
if (builder.Environment.IsDevelopment()) builder.WebHost.UseStaticWebAssets();
var connection = builder.Configuration.GetConnectionString("Marketplace") ?? "Data Source=staysphere.db;Default Timeout=4";
var provider = builder.Configuration["DatabaseProvider"] ?? "Sqlite";
builder.Services.AddDbContextFactory<MarketplaceDb>(options =>
{
    if (provider == "SqlServer") options.UseSqlServer(connection);
    else if (provider == "Sqlite") options.UseSqlite(connection);
    else throw new InvalidOperationException("DatabaseProvider must be Sqlite or SqlServer.");
});
builder.Services.AddSingleton(TimeProvider.System);
builder.Services.AddSingleton<ReservationService>();
builder.Services.AddSingleton<CatalogService>();
builder.Services.AddProblemDetails();
builder.Services.AddOpenApi();
builder.Services.AddRazorComponents().AddInteractiveServerComponents();
builder.Services.AddCascadingAuthenticationState();
builder.Services.AddAuthentication(CookieAuthenticationDefaults.AuthenticationScheme).AddCookie(options =>
{
    options.Cookie.Name = "StaySphere.Demo";
    options.Cookie.HttpOnly = true;
    options.Cookie.SameSite = SameSiteMode.Strict;
    options.Cookie.SecurePolicy = CookieSecurePolicy.SameAsRequest;
    options.ExpireTimeSpan = TimeSpan.FromHours(2);
    options.Events.OnRedirectToLogin = context => { context.Response.StatusCode = 401; return Task.CompletedTask; };
    options.Events.OnRedirectToAccessDenied = context => { context.Response.StatusCode = 403; return Task.CompletedTask; };
});
builder.Services.AddAuthorizationBuilder()
    .AddPolicy("Guest", policy => policy.RequireRole("Guest"))
    .AddPolicy("Host", policy => policy.RequireRole("Host"));
builder.Services.AddRateLimiter(options =>
{
    options.RejectionStatusCode = 429;
    options.AddPolicy("demo", context => RateLimitPartition.GetFixedWindowLimiter(
        context.Connection.RemoteIpAddress?.ToString() ?? "local",
        _ => new FixedWindowRateLimiterOptions { PermitLimit = 120, Window = TimeSpan.FromMinutes(1) }));
});

var app = builder.Build();
app.UseExceptionHandler(handler => handler.Run(async context =>
{
    var feature = context.Features.Get<Microsoft.AspNetCore.Diagnostics.IExceptionHandlerFeature>();
    if (feature?.Error is BookingProblem error)
    {
        await Results.Problem(error.Message, statusCode: error.Status).ExecuteAsync(context);
        return;
    }
    await Results.Problem("The demo could not process this request.", statusCode: 500).ExecuteAsync(context);
}));
app.UseDefaultFiles();
app.UseStaticFiles();
app.UseRateLimiter();
app.UseAuthentication();
app.UseAuthorization();
app.UseAntiforgery();
app.MapOpenApi();

await using (var db = await app.Services.GetRequiredService<IDbContextFactory<MarketplaceDb>>().CreateDbContextAsync())
    await db.Database.EnsureCreatedAsync();

app.MapGet("/health/live", () => Results.Ok(new { status = "up" }));
app.MapGet("/health/ready", async (IDbContextFactory<MarketplaceDb> factory, CancellationToken ct) =>
{
    await using var db = await factory.CreateDbContextAsync(ct);
    return await db.Database.CanConnectAsync(ct) ? Results.Ok(new { status = "ready" }) : Results.StatusCode(503);
});

var api = app.MapGroup("/api").RequireRateLimiting("demo");
api.AddEndpointFilter(async (context, next) =>
{
    var request = context.HttpContext.Request;
    if ((HttpMethods.IsPost(request.Method) || HttpMethods.IsPut(request.Method)) &&
        request.Headers["X-StaySphere-Demo"] != "1")
        return Results.Problem("Send the demo request header.", statusCode: 400);
    return await next(context);
});
api.MapGet("/properties", ([AsParameters] SearchFilters filters, CatalogService catalog, CancellationToken ct) =>
    catalog.SearchAsync(filters, ct));
api.MapPost("/session", async (HttpContext context) =>
{
    if (!context.User.IsInRole("Guest"))
        await SignInAsync(context, "Guest");
    return Results.Ok(new { role = "Guest" });
});

var reservations = api.MapGroup("/reservations").RequireAuthorization("Guest");
reservations.MapGet("/", (ClaimsPrincipal user, ReservationService service, CancellationToken ct) =>
    service.ForGuestAsync(GuestId(user), ct));
reservations.MapPost("/hold", (ClaimsPrincipal user, HoldRequest request, ReservationService service, CancellationToken ct) =>
    service.HoldAsync(GuestId(user), request, ct));
reservations.MapPost("/{id:guid}/confirm", (ClaimsPrincipal user, Guid id, ReservationService service, CancellationToken ct) =>
    service.ConfirmAsync(GuestId(user), id, ct));
reservations.MapPost("/{id:guid}/cancel", (ClaimsPrincipal user, Guid id, ReservationService service, CancellationToken ct) =>
    service.CancelAsync(GuestId(user), id, ct));

var host = api.MapGroup("/host").RequireAuthorization("Host");
host.MapGet("/analytics", (DateOnly from, DateOnly to, string? city, int? propertyId, CatalogService catalog, CancellationToken ct) =>
    catalog.AnalyticsAsync(from, to, city, propertyId, ct));
host.MapGet("/analytics.csv", async (DateOnly from, DateOnly to, string? city, int? propertyId,
    CatalogService catalog, CancellationToken ct) =>
{
    var snapshot = await catalog.AnalyticsAsync(from, to, city, propertyId, ct);
    var lines = snapshot.Properties.Select(row =>
        FormattableString.Invariant($"{row.Id},{row.BookedNights},{row.RevenueCents}"));
    return Results.File(System.Text.Encoding.UTF8.GetBytes("property_id,booked_nights,revenue_cents\n" +
        string.Join("\n", lines) + "\n"), "text/csv", "staysphere-demo.csv");
});
host.MapPut("/properties/{id:int}", async (int id, ChangeProperty request, CatalogService catalog, CancellationToken ct) =>
{
    await catalog.UpdatePropertyAsync(id, request.NightlyCents, request.IsOpen, ct);
    return Results.NoContent();
});

app.MapPost("/demo/host", async (HttpContext context, IAntiforgery csrf) =>
{
    if (!await csrf.IsRequestValidAsync(context)) return Results.BadRequest();
    await SignInAsync(context, "Host");
    return Results.Redirect("/host");
}).RequireRateLimiting("demo");
app.MapStaticAssets();
app.MapRazorComponents<App>().AddInteractiveServerRenderMode();
app.MapFallbackToFile("index.html");
app.Run();

static string GuestId(ClaimsPrincipal user) => user.FindFirstValue(ClaimTypes.NameIdentifier)!;
static async Task SignInAsync(HttpContext context, string role)
{
    var id = context.User.FindFirstValue(ClaimTypes.NameIdentifier) ?? Guid.NewGuid().ToString("N", CultureInfo.InvariantCulture);
    var roles = context.User.FindAll(ClaimTypes.Role).Select(claim => claim.Value).Append(role).Distinct();
    var claims = roles.Select(item => new Claim(ClaimTypes.Role, item)).Append(new Claim(ClaimTypes.NameIdentifier, id));
    var identity = new ClaimsIdentity(claims, CookieAuthenticationDefaults.AuthenticationScheme);
    await context.SignInAsync(new ClaimsPrincipal(identity));
}

public sealed record ChangeProperty(int NightlyCents, bool IsOpen);
public partial class Program;
