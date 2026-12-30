# Changelog

## 2.1.0 - 2026-12-30

### Added

- Select a weather entity to read its current `uv_index`, or use `attribute` to read another UV field.
- Show a provider label in any layout. The card checks the sensor, integration and attribution automatically. You can also supply fixed text or a Jinja template.
- Show measurement, report or update times as a clock, date and time, or relative time. Cards share a `last_reported` subscription when needed.
- Show rising, steady or falling UV from a template, sensor attribute, or recent history and live reports. The automatic comparison uses 90 minutes and a 0.1 UV threshold by default. Separate reports can confirm a steady value even at zero.
- Configure these options in the visual editor or YAML. The icon layout keeps the details to the left of the pyramid.

### Fixed

- Tap, hold and double-tap now support `perform-action` with Home Assistant targets, data and confirmation prompts. Existing `call-service` actions still work.
- Invalid, negative and nonnumeric readings display `N/A`. Zero remains a valid reading.

### Upgrading from 2.0.x

Keep your existing card type and resource URL. Source, timestamp and trend are off by default. See the [examples and Recorder guide](docs/examples/README.md) to enable them.

## 2.0.1 - 2026-12-27

### Added

- Added [icons and logos](docs/branding) for light and dark backgrounds in SVG and PNG formats.
- The README logo now follows your light or dark mode preference.

Dashboard layouts, configuration and resource URLs are unchanged from 2.0.0.

## 2.0.0 - 2026-12-27

### Breaking changes

- UV Index Card Plus uses `custom:uv-index-card-plus` and `uv-index-card-plus.js`. Follow the [migration guide](docs/migration-v2.md) to switch existing dashboards or roll back.
- The card, editor and action handler have separate names so Plus and UV Index Card 1.x can load together. Existing sensor settings, layouts, translations and pyramid size overrides are preserved.

## 1.3.1 - 2026-12-22

### Added

- Added Russian (`ru`) and Ukrainian (`uk`) translations by [@TheLightTwist](https://github.com/TheLightTwist) in [#4](https://github.com/tjuuljensen/uv-index-card-plus/pull/4).

## 1.3.0 - 2026-12-22

### Added

- Added `layout` option with `full`, `compact`, and `icon` layouts.
- Added `show_name`, `show_index`, and `show_risk` options for controlling visible text elements.
- Added `decimals` option for UV index formatting, clamped from 0 to 3 decimal places.
- Added Lovelace editor controls for layout, decimals, and text visibility options.
- Added Danish and incorporated Catalan, Spanish, Finnish, Hebrew, Norwegian, Polish, Brazilian Portuguese, Slovak, and Slovenian translations from outstanding upstream PRs.
- Added layout screenshots and editor screenshots for the README.

### Changed

- Refactored card rendering into clear TypeScript methods for full, compact, icon, pyramid, risk, and formatting behavior.
- Centered the pyramid and optional text together in the icon layout with an 8px gap.
- Centered the pyramid and visible readings in the full layout with a 24px gap. Hiding both readings centers the pyramid alone.
- The full layout now shows a header only for a nonblank name. Set `name: UV Index` to restore the previous default title.
- Compact layout now uses a native Home Assistant card-like text/value layout with the pyramid on the right.
- Pyramid rendering preserves the fixed SVG aspect ratio and full UV index threshold granularity.
- README now documents layouts, editor usage, installation, language support, and development workflow.
- Updated repository metadata and GitHub Actions to validate the dashboard plugin for Marketplace.

### Fixed

- Avoid treating `unknown`, `unavailable`, empty, or non-numeric entity states as UV index 0.
- Fixed inactive low-risk pyramid segments so only active low-risk segments render green.
- Removed unused tap action bookkeeping while preserving configured card actions.
- Removed the debug-only warning/error toggles from the visual editor while keeping developer support in YAML.
