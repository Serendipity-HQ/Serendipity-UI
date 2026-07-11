# Serendipity UI

The Serendipity component library — the reusable building blocks of every screen:

| Component | What it is |
|---|---|
| `ExperienceCard` | Experience listing card (grid + featured variants) |
| `GuestList` | Anonymized attendee avatars with member profile modal |
| `LaneBadge` | Passion / Growth / Surprise lane pill |
| `Nav` | Top (desktop) + bottom (mobile) app navigation |
| `Reveal` | Scroll-into-view animation wrapper |

Components are **prop-driven and stateless with respect to the app**: they take data in (`experience`, `host`, `attendees`, `isLoggedIn`, …) and never import app state or mock data. Types and design tokens come from [Serendipity-Design](https://github.com/Serendipity-HQ/Serendipity-Design).

## How it's consumed

[Serendipity-UX](https://github.com/Serendipity-HQ/Serendipity-UX) (the deployable app) depends on this repo as a git dependency:

```json
"@serendipity-hq/ui": "github:Serendipity-HQ/Serendipity-UI"
```

```tsx
import { ExperienceCard, LaneBadge, Reveal } from '@serendipity-hq/ui'
```

The package ships raw TSX; the app transpiles it via `transpilePackages` in `next.config.ts`. `react`, `next`, and `lucide-react` are peer dependencies provided by the app.

## Making a change

Open a PR here for component work: visual tweaks, new components, interaction changes. After it merges, pick it up in the app:

```bash
# in Serendipity-UX
npm update @serendipity-hq/ui
git commit -am "Bump UI package" && git push   # ← this triggers the Vercel deploy
```
