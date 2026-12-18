<!-- Paste this at the TOP of TheMissingPiece's existing README.md, above "## Layout". Keep the rest of that README as is. -->

# The Missing Piece

**A detective game, split into six microservices.** Players sign in, open a published mystery, investigate it, find evidence, interview a suspect and read a scorecard.

## Why it exists

- **Value, and to whom:** for players, a short mystery to solve. For developers and reviewers, a working example of a service-oriented system where a team of three could build in parallel without blocking each other.
- **Context:** team final project for the Web programming course at John Abbott College (2026), built by a team of three.
- **My part:** I owned the **Investigation** and **Evidence & Clue** services. I added an application service layer so controllers stop calling repositories directly, which keeps the business rules in one place.

## Highlights

- Six independently runnable ASP.NET Core APIs, each with its own PostgreSQL database
- React + Vite client signing in with authorization code + PKCE (no client secret in the browser)
- Keycloak as the identity provider; no signing keys stored in the repo
- .NET Aspire starts Postgres, Keycloak, all six APIs and the client with one command
- Unit and integration tests per service, plus a platform test that walks one player through all six APIs

## Tech stack

C# · ASP.NET Core · EF Core · PostgreSQL · React · TypeScript · Vite · Keycloak · .NET Aspire · Docker

## Screenshots

<!-- Add 1–3 screenshots of the client here, e.g. ![Case list](Docs/screenshots/cases.png) -->

---
