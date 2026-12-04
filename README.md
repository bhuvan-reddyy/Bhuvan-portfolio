# Bhuvan-portfolio

Static portfolio built with HTML, CSS, Canvas and JavaScript. From the repository root, run:

```powershell
python -m http.server 5500 --bind 127.0.0.1
```

Open [the local portfolio](http://localhost:5500/). The page runs directly from the static files.

## Developer Pulse and mobile navigation

Developer Pulse uses Boston calendar dates, the visitor’s timezone, and month-level employment dates from the experience timeline. Time in listed roles excludes the gap between Airbnb and MFS. Public GitHub repositories and events come from the [GitHub REST API](https://docs.github.com/en/rest/activity/events#list-public-events-for-a-user), with a 30-minute browser cache and a profile link available when the API is unavailable.

Mobile navigation uses the existing section anchors, and project detail views reuse the existing live demonstrations. Use the Search button or Ctrl+K and Command+K to find content. Recruiter View reduces motion and shows the résumé, experience, skills, projects, education, and contact sections.

Portfolio resume links use the approved [PDF](assets/cv/dotnet/Bhuvan_Sai_Reddy_Resume.pdf) and [DOCX](assets/cv/dotnet/Bhuvan_Sai_Reddy_Resume.docx).

## Engineering fact sources

The [local facts dataset](assets/data/engineering-facts.json) includes 52 facts across 15 categories, each with a source URL and verification date. The date-matched history panel uses the CERN and UCLA records below.

- [Microsoft Learn · C# async scenarios](https://learn.microsoft.com/en-us/dotnet/csharp/asynchronous-programming/async-scenarios)
- [Microsoft Learn · LINQ queries](https://learn.microsoft.com/en-us/dotnet/csharp/linq/get-started/introduction-to-linq-queries)
- [Angular · Route loading strategies](https://angular.dev/guide/routing/loading-strategies)
- [Angular · Signals](https://angular.dev/guide/signals)
- [Microsoft Learn · ASP.NET Core Blazor](https://learn.microsoft.com/en-us/aspnet/core/blazor/)
- [React · State as a Snapshot](https://react.dev/learn/state-as-a-snapshot)
- [React · Render and Commit](https://react.dev/learn/render-and-commit)
- [FastAPI · Concurrency and async/await](https://fastapi.tiangolo.com/async/)
- [Python · asyncio](https://docs.python.org/3/library/asyncio.html)
- [AWS · What is AWS Lambda?](https://docs.aws.amazon.com/lambda/latest/dg/welcome.html)
- [AWS · Amazon SQS standard queues](https://docs.aws.amazon.com/AWSSimpleQueueService/latest/SQSDeveloperGuide/standard-queues.html)
- [Microsoft Learn · Azure App Service overview](https://learn.microsoft.com/en-us/azure/app-service/overview)
- [Microsoft Learn · Managed identities](https://learn.microsoft.com/en-us/entra/identity/managed-identities-azure-resources/overview)
- [Microsoft Learn · Retrieval-augmented generation](https://learn.microsoft.com/en-us/azure/search/retrieval-augmented-generation-overview)
- [PostgreSQL · Transactions](https://www.postgresql.org/docs/current/tutorial-transactions.html)
- [PostgreSQL · Introduction to indexes](https://www.postgresql.org/docs/current/indexes-intro.html)
- [AWS Prescriptive Guidance · Transactional outbox](https://docs.aws.amazon.com/prescriptive-guidance/latest/cloud-design-patterns/transactional-outbox.html)
- [Azure Architecture Center · Cache-aside pattern](https://learn.microsoft.com/en-us/azure/architecture/patterns/cache-aside)
- [AWS Glue · Tracking processed data](https://docs.aws.amazon.com/glue/latest/dg/monitor-continuations.html)
- [Microsoft Learn · Mapping data flows](https://learn.microsoft.com/en-us/azure/data-factory/concepts-data-flow-overview)
- [MDN · Cross-Origin Resource Sharing](https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/CORS)
- [MDN · Using HTTP cookies](https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/Cookies)
- [CERN · Where the Web was born](https://home.cern/science/computing/the-birth-of-the-web/where-web-was-born/)
- [CERN · Licensing the Web](https://home.cern/science/computing/the-birth-of-the-web/licensing-web/)
- [Leonard Kleinrock, UCLA · Internet's first words](https://www.lk.cs.ucla.edu/internet_first_words.html)
- [Schwaber and Sutherland · The Scrum Guide](https://scrumguides.org/scrum-guide.html)

## Project demonstrations

- GMT-Manager and ESG Integration use fictional workspace and processing records. Architecture diagrams describe conceptual layers.
- StaySphere includes an [independent .NET 10, Angular 22 and Blazor demo](projects/staysphere/README.md) with EF Core inventory constraints, mock payment confirmation and host analytics. The portfolio also includes a browser preview with separate synthetic session state.
- H-1B Intelligence generates separate synthetic datasets for LCA filings and petition decisions. It provides employer comparisons, wage percentiles, a schematic state map and decision-rate calculations. Its intended public sources are [DOL OFLC disclosures](https://www.dol.gov/agencies/eta/foreign-labor/performance) and the [USCIS H-1B Employer Data Hub](https://www.uscis.gov/tools/reports-and-studies/h-1b-employer-data-hub).
- The engineering playground runs deterministic simulations in the browser.

## Assets

The portrait uses the supplied original JPEG and responsive WebP variants. The university marks are sourced from the [official Hult media kit](https://www.hult.edu/newsroom/) and the [Presidency University website](https://presidencyuniversity.in/).
