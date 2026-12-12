# davebokil-portfolio

Personal portfolio website of Dave Bokil, built with Vue and Nuxt. Live at [davebokil.com](https://davebokil.com).

## Setup

```bash
npm install
npm run dev      # start dev server at http://localhost:3000
npm run build    # production build
npm run generate # static site generation
npm run format   # prettier
```

### Environment variables

Server routes read these through Nuxt runtime config:

| Variable | Used by |
|----------|---------|
| `NUXT_RESEND_API_KEY` | Contact form and REVE Model 1 support form (sent via Resend) |
| `NUXT_GATE_PASSWORD` | Password gate on the protected case studies |

## Pages

| Route | What it is |
|-------|------------|
| `/` | Homepage. The first screen is a full-width **DAVEBOKIL** wordmark on a peachpuff canvas: hovering each letter recolours the page, and letters wiggle on hover and idly nudge until first interaction. Below it, the **Selected work** list (case studies with summary, headline metric, role, year and tags, then Recognition and Side projects). A bottom-right page curl turns to `/psych`; on desktop it slides away once you scroll past the first screen, and on mobile it only appears at the very bottom of the page, below the work list. On mobile the intro follows the nav instead of filling the screen, so it stays clear of the browser's toolbar. |
| `/psych` | Psychedelic poster take on the homepage: animated bands, spirals, and a blinking eye that follows the cursor. Has a "Back to the work" link to `/#work`; the page curl turns back home. Not indexed. |
| `/nbpa-portal`, `/nbpa-crm`, `/poeltl`, `/g-league-vote` | Case studies; most sections sit behind `PasswordGate`. `/g-league-vote` isn't linked anywhere. |
| `/reve-model-1` | REVE Model 1 iOS app case study (not gated), plus `/support` and `/privacy-policy` |
| `/contact` | Contact form, on the same colour-changing canvas as the homepage (hover the CONTACT letters) |

Each linked case study ends with a "Next case study" link, cycling through the case studies in list order.

## Adding or changing work

`app/data/projects.js` is the single list of everything the site links to as work. The homepage list, the nav's Portfolio and Fun Stuff menus, and the "Next case study" links all read from it, so add, remove or reorder projects there. Each entry has a `group` (`work`, `recognition` or `side`), and the order within a group is the order on the site. `trackLabel` is the GA label for nav clicks; keep it stable so historical data lines up.

## Structure

```
app/
  assets/css/main.css      global styles, nav frame, shared typography
  assets/css/casestudy.css styles shared by the case study pages (loaded per page as scoped CSS)
  components/
    SiteNav.vue            top navigation (Portfolio / Fun Stuff dropdowns, built from projects.js)
    WorkList.vue           homepage Selected work list
    NextProject.vue        "Next case study" link at the foot of each case study
    WiggleWord.vue         letters that recolour the page on hover (homepage wordmark, contact title)
    PageCurl.vue           draggable page-curl transition between pages
    PsychEye.vue           the /psych eye, shared with the homepage curl
    PasswordGate.vue       gate for protected case studies
  composables/
    useTrackEvent.js       GA event helper
    psychEyeBox.js         where the /psych eye sits, so the homepage curl can land on it
  data/projects.js         the work list (see above)
  pages/                   routes (see above)
server/
  api/                     contact, support and gate endpoints
  utils/gateRateLimit.ts   rate limiting for the password gate
public/images/             case-study and OG images
```

## Design notes

- **Typography:** Inter (Google Fonts, loaded in `nuxt.config.ts`) is the site's typeface, exposed as `--font-sans` in `main.css`. The exception is `/psych`, which uses Shrikhand for its poster lettering; the homepage loads it in the background after first render so the page turn doesn't show a font swap. It uses two weights: Black (900) for the wordmark and page titles, Regular (400) for everything else. All text is tracked at −0.015em.
- **Homepage wordmark and tagline** are sized in JS so the visible letters span exactly edge to edge. The script measures each line's first and last letters on a canvas to allow for the font's built-in side spacing.
- **PageCurl** takes `to`, `bg` (the turning page's colour) and `reveal-bg` (the page underneath). A slot sets what peeks out from under the corner and defaults to the eye. Dragging past about 35% of the viewport, clicking, or pressing Enter/Space turns the page. Optional props:
  - `landing`: a function giving where the revealed content sits on the destination page. While turning, the content grows into that box so the swap is seamless (the homepage passes `psychEyeBox`).
  - `away`: slides the corner off-screen (the homepage sets it once the hero is scrolled past).
  - `breathe-delay`: milliseconds before the idle "breathing" starts (6000 on the homepage).
- **Light pages** (homepage, contact) pass `light` to `SiteNav` for black links, and use `WiggleWord` with a `@color` handler to recolour their background.
- **Analytics:** besides `menu_click` and `page_curl_turn`, the site sends `work_list_click`, `work_cue_click`, `next_case_study_click` and `psych_to_work_click` through `useTrackEvent`.
- Motion respects `prefers-reduced-motion`.
