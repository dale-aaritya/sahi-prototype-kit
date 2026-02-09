# Sahi Prototype Kit

Reusable scaffolding for rapidly prototyping Sahi app features. Built for product managers to duplicate a template and drop in Figma screens as HTML — with or without Claude Code.

## Setup (one-time)

```bash
git clone https://github.com/dale-aaritya/sahi-prototype-kit.git
cd sahi-prototype-kit
python3 -m http.server 8081
```

Open [http://localhost:8081/template/](http://localhost:8081/template/) in Chrome to verify it works.

## Using with Claude Code

This kit is designed to work with [Claude Code](https://claude.com/claude-code). You describe your feature, provide Figma screenshots, and Claude builds the prototype.

### Starting a new prototype

1. Open a terminal in the `sahi-prototype-kit/` directory
2. Run `claude` to start Claude Code
3. Give it a prompt like:

```
Create a new prototype in my-feature/ for a stock alerts feature.
Use the shared kit from shared/css and shared/js.
Copy the template from template/index.html as a starting point.
Here are the Figma screens: [drag screenshots into the chat]
```

### Tips for working with Claude Code

- **Drag Figma screenshots** directly into the Claude Code chat — it can see images and translate them to HTML
- **Reference the example**: Say "look at examples/pledge/index.html for the pattern" so Claude understands the conventions
- **Iterate screen by screen**: Start with "build the home screen", then "add the detail screen", etc.
- **Preview as you go**: Keep `python3 -m http.server 8081` running and ask Claude to check it in the browser
- **Useful prompts**:
  - "Add a new screen called {name} with a back button and these elements: ..."
  - "Use the .balance-card component to show these values: ..."
  - "Make the action row navigate to the {screen} screen"
  - "Check the component cheat sheet below — use .filter-pill for the tabs"

### Example session

```
You: Create a new prototype for the SIP feature. Copy template/ to sip/.
     The first screen should show a list of active SIPs using .action-row components.
     Each row should navigate to a detail screen showing .line-item rows with SIP details.
     Use the .badge--profit component for active status.
     Here's the Figma: [screenshot]

Claude: [creates sip/index.html with screens, navigation, and styles]

You: Add a "Create SIP" screen with a form. Use .btn-primary for the submit button
     and .footer-cta for sticky positioning.

Claude: [adds screen-create-sip with form fields and CTA]
```

## Creating a Prototype Manually

1. Copy the `template/` folder and rename it (e.g. `my-feature/`)
2. Open `my-feature/index.html`
3. Add screens inside `<div class="device-frame">`
4. Add feature-specific CSS in the `<style>` block
5. Serve and preview: `python3 -m http.server 8081`

## Screen Pattern

Every screen follows this structure:

```html
<div class="screen" id="screen-{name}">
  <!-- Status bar -->
  <div class="status-bar">...</div>

  <!-- Page header (sub-screens) or Home header (root) -->
  <div class="page-header">
    <div class="page-header__nav">
      <button class="page-header__back" onclick="router.back()">...</button>
      <h1 class="page-header__title">Title</h1>
    </div>
  </div>

  <!-- Your content -->

  <!-- Footer (optional) -->
  <div class="footer-spacer"></div>
  <div class="footer-cta">
    <button class="btn-primary">Action</button>
  </div>
</div>
```

## Navigation

| Action | Pattern |
|--------|---------|
| Navigate forward | `data-navigate="{screen-id}"` on any element |
| Go back | `onclick="router.back()"` on back button |
| Dismiss element | `data-dismiss="{element-id}"` on close button |

The router reads the `id` attribute minus the `screen-` prefix. So `id="screen-settings"` is navigated to via `data-navigate="settings"`.

## Component Cheat Sheet

| Class | What it renders |
|-------|----------------|
| `.status-bar` | iOS-style status bar with time + icons |
| `.page-header` | Back button + title header with gradient |
| `.home-header` | Home screen header (search bar area) |
| `.search-bar` | Search input placeholder |
| `.tab-pills` / `.tab-pill` | Horizontal pill toggle buttons |
| `.tab-bar` | Bottom navigation bar with 5 tabs |
| `.tab-bar__trade` | Center floating action button |
| `.balance-card` / `.balance-row` | Card with labeled value rows + chevrons |
| `.pledge-banner` | Bordered CTA banner with illustration |
| `.promo-banner` | Dismissible promotional banner |
| `.action-row` | Tappable row with icon + label + chevron |
| `.holding-summary` | Portfolio summary card with P&L |
| `.indices-row` / `.index-chip` | Horizontal scrolling index ticker chips |
| `.buzzing-stocks` / `.buzzing-card` | Horizontal scrolling stock cards |
| `.line-item` | Label + value row (for breakdowns) |
| `.badge` | Small colored chip (`.badge--profit`, `.badge--loss`, `.badge--peach`) |
| `.stock-list-item` | Checkbox + stock info + margin row |
| `.custom-checkbox` | Toggle with `.checked` class |
| `.qty-control` | Minus / value / plus stepper control |
| `.filter-row` / `.filter-pill` | Horizontal filter pill bar |
| `.txn-item` | Transaction history row |
| `.confirm-container` | Centered success/loading screen |
| `.footer-cta` | Sticky bottom CTA with gradient fade |
| `.btn-primary` | Full-width gradient action button |
| `.screen-stub` | Empty state placeholder text |

## Design Tokens

All tokens are CSS custom properties available globally:

| Token | Value |
|-------|-------|
| `--surface-solid-neutral-L1` | `#1C1B1F` (card background) |
| `--surface-solid-neutral-L0` | `#131316` (tab bar bg) |
| `--text-neutral-primary` | `#EDEDF0` |
| `--text-neutral-secondary` | `rgba(237,237,240,0.64)` |
| `--text-neutral-tertiary` | `rgba(237,237,240,0.40)` |
| `--text-profit` | `#22C55E` |
| `--text-loss` | `#EF4444` |
| `--button-primary-surface` | `#C27A4A` (brand peach) |
| `--border-default-L5` | `rgba(255,255,255,0.08)` |
| `--size-XL` | `22px` |
| `--size-L` | `18px` |
| `--size-M` | `16px` |
| `--size-S` | `14px` |
| `--size-XS` | `12px` |
| `--size-XXS` | `10px` |
| `--family-body` | `'Lato', sans-serif` |

## File Structure

```
sahi-prototype-kit/
├── README.md                       ← You are here
├── shared/
│   ├── css/
│   │   ├── tokens.css              ← Design tokens & font import
│   │   ├── shell.css               ← Device frame, screen system, transitions
│   │   └── components.css          ← All reusable UI components
│   └── js/
│       └── router.js               ← Hash router + event delegation
├── template/
│   └── index.html                  ← Blank starter (copy this)
└── examples/
    └── pledge/
        └── index.html              ← Full working example (12 screens)
```

## Working Example

See `examples/pledge/` for a complete 12-screen prototype demonstrating all components in action:

```bash
python3 -m http.server 8081
# Open http://localhost:8081/examples/pledge/
```

The pledge example shows: home screen with portfolio, funds screens with balance breakdowns, pledge flow (select holdings, confirm, success), unpledge flow, and transaction history.
