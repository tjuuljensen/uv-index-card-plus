# Changelog

## Unreleased

### Changed

- Compare UV readings over 90 minutes by default. Existing explicit periods still apply.
- Count unchanged UV values from distinct reports, including weather attributes. Automatic trends share report subscriptions with the timestamp display and work with the time hidden.

### Added

- Detect provider report times and support `timestamp_attribute: last_reported` for sensors that repeat the same UV value.

- Optional reading time and UV trend in all layouts, with automatic detection, attribute and Jinja overrides, and visual editor controls.
- Estimate the UV direction from recent history or live readings when the provider supplies no trend.
- Keep the source and time beside the pyramid in the icon layout.
- Read the current UV index from weather entities or a configurable entity attribute.
- Use the integration name or attribution when the sensor has no source label.
- Optional UV provider label in all layouts, with automatic source detection and a static text or Home Assistant Jinja override in YAML and the visual editor.

### Fixed

- Invalid and negative readings display N/A instead of a partial number or zero.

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
