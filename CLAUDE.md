# Claude Code Instructions for Sahi Prototype Kit

## What this is
A prototype scaffolding kit for Sahi trading app features. All prototypes are single HTML files that render as a 360x780px mobile device frame with slide transitions between screens.

## Key conventions
- **Shared CSS**: Always link to `shared/css/tokens.css`, `shared/css/shell.css`, and `shared/css/components.css` (adjust relative path based on prototype location)
- **Shared JS**: Always link to `shared/js/router.js` at the bottom of the body
- **Screens**: Each screen is `<div class="screen" id="screen-{name}">` inside a `<div class="device-frame">`
- **Navigation**: Use `data-navigate="{screen-id}"` for forward navigation, `onclick="router.back()"` for back buttons
- **Feature-specific CSS**: Put in an inline `<style>` block in the HTML head — do NOT modify shared files
- **Status bar**: Copy the status bar SVG block from `template/index.html` into every screen

## When creating a new prototype
1. Copy `template/index.html` to a new directory (e.g. `my-feature/index.html`)
2. Adjust CSS/JS link paths relative to the new file location
3. Add screens following the pattern in the template
4. Add feature-specific styles in the inline `<style>` block
5. Serve with `python3 -m http.server 8081` from the repo root

## Reference files
- `template/index.html` — Minimal starter with 2 example screens
- `examples/pledge/index.html` — Full 12-screen example showing all patterns
- `SellerScreen/index.html` — 13-screen option seller prototype using shared + domain-specific components
- `shared/css/components.css` — All available component classes (read this for the component API)

## Available components (use these class names)
Status bar: `.status-bar`, `.status-bar__time`, `.status-bar__icons`
Page header: `.page-header`, `.page-header__nav`, `.page-header__back`, `.page-header__title`
Home header: `.home-header`, `.search-bar`, `.search-bar__icon`, `.search-bar__text`
Tab pills: `.tab-pills`, `.tab-pill`, `.tab-pill.active`
Bottom tab bar: `.tab-bar`, `.tab-bar__item`, `.tab-bar__label`, `.tab-bar__trade`
Balance card: `.balance-card`, `.balance-row`, `.balance-row__label`, `.balance-row__value`, `.balance-row__chevron`
Action rows: `.action-rows`, `.action-row`, `.action-row__icon`, `.action-row__label`, `.action-row__chevron`
Banners: `.pledge-banner`, `.promo-banner`
Cards: `.holding-summary`, `.index-chip`, `.buzzing-card`
List items: `.stock-list-item`, `.line-item`, `.txn-item`
Controls: `.custom-checkbox`, `.qty-control`, `.filter-pill`, `.btn-primary`, `.btn-sheet`, `.btn-sheet--danger`, `.btn-sheet--success`, `.btn-sheet--muted`
Layout: `.footer-cta`, `.footer-spacer`, `.tab-bar-spacer`, `.content-spacer`, `.screen-stub`, `.divider`
Badges: `.badge`, `.badge--profit`, `.badge--loss`, `.badge--peach`
Confirm screen: `.confirm-container`, `.confirm-anim`, `.confirm-title`, `.confirm-subtitle`
Bottom sheet: `.sheet-overlay`, `.bottom-sheet`, `.bottom-sheet__handle`, `.bottom-sheet__header`, `.bottom-sheet__title`, `.bottom-sheet__subtitle`, `.bottom-sheet__row`, `.bottom-sheet__row-label`, `.bottom-sheet__row-value`, `.bottom-sheet__section-title`, `.bottom-sheet__actions`
Toast: `.toast`, `.toast--success`, `.toast__icon`, `.toast__text`
Position item: `.position-item`, `.position-item__info`, `.position-item__name`, `.position-item__meta`, `.position-item__right`, `.position-item__ltp`, `.position-item__pnl`
Review bar: `.review-bar`, `.review-bar__top`, `.review-bar__label`, `.review-bar__metrics`, `.review-bar__metric`, `.review-bar__metric-label`, `.review-bar__metric-value`
Metrics grid: `.metrics-grid`, `.metrics-grid__item`, `.metrics-grid__label`, `.metrics-grid__value`, `.metrics-grid__value--profit`, `.metrics-grid__value--loss`
Stats row: `.stats-row`, `.stats-row__item`, `.stats-row__label`, `.stats-row__value`
Empty state: `.empty-state`, `.empty-state__icon`, `.empty-state__title`, `.empty-state__subtitle`
Checkbox row: `.checkbox-row`, `.checkbox-row__label`
Portfolio summary: `.portfolio-summary`, `.portfolio-summary__label`, `.portfolio-summary__row`, `.portfolio-summary__value`, `.portfolio-summary__action`, `.portfolio-summary__sub`, `.portfolio-summary__sub-label`, `.portfolio-summary__sub-value`

## Design tokens (CSS custom properties)
- Surfaces: `--surface-solid-neutral-L1` (#1C1B1F), `--surface-solid-neutral-L0` (#131316)
- Transparent surfaces: `--surface-transparent-success-L2`, `--surface-transparent-danger-L2`, `--surface-transparent-teal-L2`
- Text: `--text-neutral-primary`, `--text-neutral-secondary`, `--text-neutral-tertiary`
- Semantic: `--text-profit` (#22C55E), `--text-loss` (#EF4444), `--text-accent-teal` (#2DD4BF)
- Borders: `--border-default-L5`, `--border-success-L3`, `--border-danger-L3`, `--border-teal-L3`
- Brand: `--button-primary-surface` (#C27A4A)
- Sizes: `--size-XL` (22px) through `--size-XXS` (10px)
- Font: `--family-body` ('Lato', sans-serif)
