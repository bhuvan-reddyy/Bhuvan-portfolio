# StaySphere

Intelligent Property Reservation & Hospitality Management System. This independent local project uses synthetic listings, demo roles, and mock payment confirmation. The static portfolio also includes an in-browser preview with separate session state.

## Run locally

Install a stable .NET 10 SDK and Node 22.22.3 or a compatible runtime from the [Angular 22 compatibility table](https://angular.dev/reference/versions). From the portfolio root, start the API and Blazor app in one PowerShell terminal:

```powershell
dotnet run --project projects/staysphere/StaySphere --urls http://localhost:5165
```

Start Angular in a second terminal:

```powershell
Set-Location projects/staysphere/guest
npm ci
npm start
```

- Guest discovery and reservations: [localhost:4200](http://localhost:4200/)
- Blazor host dashboard: [localhost:4200/host](http://localhost:4200/host)
- OpenAPI document: [localhost:5165/openapi/v1.json](http://localhost:5165/openapi/v1.json)
- Database readiness: [localhost:5165/health/ready](http://localhost:5165/health/ready)

Place a hold and confirm it in the guest app, then open the host dashboard. The demo host button grants the current local browser a synthetic host role. Hosts can filter reports by date, city and property, export CSV, change prices, and close listings to new holds. The browser preview in the portfolio uses its own synthetic session.

## Implemented architecture

```mermaid
flowchart LR
  Angular[Angular guest app] --> API[ASP.NET Core API]
  Blazor[Blazor host workspace] --> App[Application services]
  API --> App
  App --> Domain[Reservation and inventory rules]
  App --> EF[EF Core]
  EF --> DB[(SQLite or SQL Server)]
  DB --> Outbox[Persisted outbox events]
```

The API and host portal share a modular monolith. Domain models and date rules stay separate from EF configuration and transport concerns. Search performs server-side filtering, ordering, and paging. The guest session sends an opaque cookie, and state-changing API requests need a same-origin demo header. Role checks protect host endpoints, guest ownership scopes reservation reads and writes, and mock confirmation creates transactionally recorded payment and booking events. The local role enrollment is deliberately open to anyone using the demo. Production identity should replace it with a trusted identity provider, assigned roles, and hardened transport and CSRF configuration.

### Inventory and transaction boundaries

```mermaid
erDiagram
  PROPERTY ||--o{ RESERVATION : accepts
  RESERVATION ||--o{ OCCUPIED_NIGHT : reserves
  RESERVATION ||--o{ OUTBOX_EVENT : records
  PROPERTY {
    int Id PK
    int NightlyCents
    int Capacity
    boolean IsOpen
  }
  RESERVATION {
    uuid Id PK
    int PropertyId FK
    string GuestId
    string RequestKey
    date CheckIn
    date CheckOut
    string Status
    uuid Revision
  }
  OCCUPIED_NIGHT {
    int PropertyId PK
    date Date PK
    uuid ReservationId FK
  }
  OUTBOX_EVENT {
    uuid Id PK
    uuid ReservationId FK
    string Type
  }
```

A stay is a half-open date range. The composite primary key on property and night makes overlapping holds mutually exclusive even when both requests see a listing in search. A serializable transaction writes the reservation, nights, and outbox together. Guest plus request key is unique, so identical hold retries return the existing reservation and a reused key with a changed payload returns a conflict. Revision tokens and bounded retries address concurrency on transitions. Read paths classify timed-out holds immediately. The next hold on that property reclaims the expired nights transactionally and records the expiry event. Confirmation never revives an expired hold.

SQLite is the default and the tested provider. To exercise SQL Server locally, supply `DatabaseProvider=SqlServer` and set `ConnectionStrings__Marketplace` in your own environment to an empty development database. The prototype bootstraps it with EF Core. Use managed migrations and review generated DDL and transaction tests on the real provider before production use. Connection settings belong outside source control.

### Analytics definitions

The report window uses inclusive start and exclusive end dates. Revenue clips confirmed stays to the report window and uses the rates captured at booking time. Occupancy divides confirmed property-nights by selected property capacity in nights. ADR divides attributed revenue by booked nights, and RevPAN divides it by selected property-nights. Length of stay and booking lead time describe the matching confirmed reservations. Conversion, customer cohorts, SSRS, and Power BI publishing are follow-on designs; the public browser preview demonstrates session funnel concepts with synthetic data.

## Proposed AWS cloud and event architecture

```mermaid
flowchart LR
  Users[Guest and host apps] --> ALB[Application Load Balancer]
  ALB --> App[Amazon ECS on Fargate]
  App --> SQL[(Amazon RDS for SQL Server)]
  App -. search cache .-> Redis[(Amazon ElastiCache)]
  SQL --> Worker[Outbox worker]
  Worker --> Topic[Amazon SNS reservation topic]
  Topic --> Notify[SQS notifications queue]
  Topic --> BI[SQS analytics queue]
  App -. identity and secrets .-> Cloud[IAM task roles and Secrets Manager]
  App -. telemetry .-> Monitor[Amazon CloudWatch]
```

A publisher would claim outbox rows and mark them dispatched only after SNS acknowledges publication. Consumers would deduplicate event IDs, retry transient failures, and move repeatedly failing messages to an SQS dead-letter queue. ElastiCache would cache catalog reads for a bounded TTL and invalidate entries after price or inventory changes. Booking decisions would continue to use the database. Blazor Server would require WebSocket routing and session affinity across app instances. This AWS architecture is a proposed deployment for the independent project. The local implementation uses SQLite by default, and the repository contains an example Azure DevOps pipeline for build and test gates.

## Delivery walkthrough

Plan acceptance criteria → refine backlog → review the API and inventory design → implement incremental changes → run API, concurrency and UI checks → demo the synthetic workflow → triage defects and capture retrospective actions. This illustrates delivery for the independent project.

## Tests

```powershell
dotnet test projects/staysphere/StaySphere.Tests/StaySphere.Tests.csproj
Set-Location projects/staysphere/guest
npm ci
npm run build
npm test
```

xUnit checks SQLite overlap handling with simultaneous requests, idempotent replay, invalid date ranges, expiry, ownership, state transitions and reporting. Angular tests check date handling and the API interceptor/request payload. The [HTTP smoke test](smoke.mjs) exercises a running local server, including guest authorization, date-filtered catalog access, hold replay, competing requests, mock confirmation and cancellation.

The [Playwright walkthrough](browser-smoke.mjs) covers both apps and the portfolio at a phone width. Start the two apps and the portfolio preview first. Run it with Playwright available to Node, or set `STAYSPHERE_PLAYWRIGHT` to the absolute path of a temporary installation's `playwright-core/index.mjs`. Set `STAYSPHERE_CHROME` to an installed Chrome executable if you are using `playwright-core` without a downloaded browser. For repeatable browser tests use a fresh synthetic database. The walkthrough changes demo listing prices.
