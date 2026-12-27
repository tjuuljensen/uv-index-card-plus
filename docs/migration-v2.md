# Migrate to UV Index Card Plus 2.0

Version 2 changes the dashboard card type from `custom:uv-index-card` to `custom:uv-index-card-plus`. Your UV sensor, layout, visibility settings, language, decimal precision and actions can stay the same. The display name, JavaScript file and resource URL change. The original card and Plus can run together.

| Item | Version 1 | Version 2 |
| --- | --- | --- |
| Card picker | UV Index Card | UV Index Card Plus |
| Dashboard type | `custom:uv-index-card` | `custom:uv-index-card-plus` |
| Bundle | `uv-index-card.js` | `uv-index-card-plus.js` |
| Manual resource | `/local/uv-index-card.js` | `/local/uv-index-card-plus.js` |
| Marketplace directory | `www/community/uv-index-card/` | `www/community/uv-index-card-plus/` |

## 1. Save a working copy

- Copy the raw YAML of each affected dashboard, including nested cards and templates. Record the current resource URL including any version suffix, its installation method and the installed version.
- Keep the matching old bundle or make a Home Assistant backup. If you use this fork's v1.3.1, the [v1.3.1 bundle](https://github.com/tjuuljensen/uv-index-card-plus/releases/download/v1.3.1/uv-index-card.js) is available for rollback.
- Check which repository you installed. The original `t1gr0u/uv-index-card` and this fork's 1.x releases share the old type and filename. Only one 1.x module can be active at a time.

## 2. Load Plus alongside version 1

The safest way to compare versions is a manual installation of Plus. Keep the existing 1.x resource loaded during the trial.

1. Copy the built `dist/uv-index-card-plus.js` or the matching 2.x release asset to `/config/www/uv-index-card-plus.js`.
2. Under **Settings > Dashboards**, open the top-right menu, select **Resources > Add resource** and register `/local/uv-index-card-plus.js` as a **JavaScript module**. If resources are managed in YAML, add the following entry to the existing `lovelace.resources` list and run `lovelace.reload_resources` instead.

   ```yaml
   - url: /local/uv-index-card-plus.js
     type: module
   ```

3. Reload your browser. Check that the card picker shows **UV Index Card Plus** and that existing 1.x cards still work.

If Marketplace manages the renamed fork, an update can replace its 1.x files and resource. Wait until you have a backup and have tested the new card before updating. For a permanent Marketplace installation, follow the [installation instructions](../README.md#installation) and use the URL supplied by Marketplace. Remove the manual Plus resource when switching to Marketplace so only one copy of Plus loads. If the original and Plus are separate entries, check the repository owner before removing either one.

## 3. Migrate one card first

Duplicate a working card on a test view. In its code editor, change only the `type` line. For example, a compact card becomes

```yaml
type: custom:uv-index-card-plus
entity: sensor.openuv_current_uv_index
layout: compact
name: UV Index
show_risk: true
decimals: 1
```

Keep your own entity ID. Compare the reading, risk, pyramid and visible text with the old card. Open the visual editor and check the layout and language. Verify configured actions only when safe to run. Check mobile and desktop widths. In the full layout, set `name: UV Index` if you want an explicit title.

If your theme sets pyramid sizes, Plus reads `--uv-index-card-plus-pyramid-size` and `--uv-index-card-plus-compact-pyramid-size` first. The corresponding 1.x variables still work as fallbacks. Update any custom CSS selectors that target the old card element directly.

## 4. Finish or roll back

**Finish.** Change the remaining card types, including those in stacks, conditional cards and templates. Reload the dashboards and verify each one. Remove the old resource only after confirming no cards still use it. If you want to keep both versions, leave both resources registered.

**Roll back.** Restore the recorded 1.x bundle and resource if removed, then restore the saved dashboard YAML or change the affected types back to `custom:uv-index-card`. Reload resources if managed in YAML and refresh the browser. Confirm that the old cards work before removing the Plus test resource and file.
