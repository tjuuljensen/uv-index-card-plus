# Screenshot Assets

The [main guide](../../README.md#source-time-and-trend) uses the following Chrome captures of the built card. The examples use fixed sample data, English labels and a 24-hour clock. The Home Assistant card frame and entity connection are simulated.

| Image | Card configuration | Sample data |
| --- | --- | --- |
| [Compact](uv-met-no.png) | [Met.no](../examples/met-no.yaml) | Weather attribute rising from 3.1 to 4.6, reported 8 minutes ago |
| [Icon](uv-openweathermap.png) | [OpenWeatherMap](../examples/openweathermap.yaml) | Two reports of 2.1, the last at 12:20 |
| [Full](uv-combined-uv.png) | [Combined sensor](../examples/combined-uv.yaml) | DMI measurement of 7.2 at 12:20 with a falling trend |

## Basic layouts and legacy editor

- `uv-index-card.png` for the default full layout without a title
- `uv-index-card-full-named.png` for the full layout with a title
- `uv-index-card-compact.png` for the compact layout
- `uv-index-card-icon.png` for the icon layout with text
- `uv-index-card-icon-no-text.png` for the pyramid alone
- `uv-index-card-editor.png` for the legacy 1.x visual editor
