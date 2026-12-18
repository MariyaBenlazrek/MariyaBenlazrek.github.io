<!-- Draft for the team's MyFunds repo. Agree on it with Elnara and Youana before anyone commits it. -->

# MyFunds

**Budgeting that asks "can I afford it?" instead of "log every coffee."**

Most budgeting apps fail because nobody logs every purchase. MyFunds has students plan their month once, then check a purchase before they make it.

## Why it exists

- **Value, and to whom:** students on a tight monthly budget who won't track every expense but still want to know whether a purchase fits.
- **Context:** team project (3 students) for the mobile application development course at John Abbott College, 2026.

## Features

- **Monthly Setup:** income and planned spending, set once a month
- **Dashboard:** where the month stands at a glance
- **Budget:** category budgets and what's been spent in each
- **Can I Afford It?:** check a purchase against the plan before buying
- **Smart Budget Rebalancer:** a local algorithm that suggests how to rebalance category budgets (no AI API)
- **Budgeting Guide**, **Profile**, **About Us**

All money results are estimates, not financial advice.

## Team

| Member | Screens and features |
|---|---|
| Mariya Benlazrek | Dashboard, Budget, Smart Budget Rebalancer, About Us |
| Elnara Kanybek | Login / Registration, Monthly Setup, Profile, No-Spend Challenge |
| Youana | Budgeting Guide, Can I Afford It?, AI Purchase Advisor, app-wide rules |

## Architecture

- Kotlin Multiplatform with Compose Multiplatform UI; shared code lives in the `shared` module (`commonMain`)
- One calculator class holds every budgeting formula, so all screens agree on the numbers
- Data stored in Supabase through repository classes

## Workflow

- GitHub Actions: lint check on every pull request, plus a release workflow
- Branch protection on `main`; changes go through reviewed pull requests

## Run it

1. Clone the repo and open it in Android Studio.
2. Add the Supabase URL and anon key to your local, git-ignored config (never commit them).
3. Run the `composeApp` Android target on an emulator or device.

<!-- Adjust step 2 and 3 to match the project's real setup. -->

## Screenshots

<!-- Add Dashboard, Budget and Can I Afford It? screenshots here. -->
