# Pro Themes (CryptoForex) — Flarum Extension

A complete theming system for a crypto/forex Flarum forum, inspired by CoinGecko, Spectrum, and Reddit.

- 60+ professional presets (dark, light, neon, finance-focused palettes)
- 60+ font families (toggle Google Fonts on/off)
- Per-user theme, font, font size, border-radius, density
- Admin defaults + brand colors + custom CSS vars
- Theme switcher in the header for instant preview

## Install

### Option A: Manual (zip upload)
1. Upload the `cryptoforex-flarum-pro-themes` folder to `./extensions/cryptoforex/flarum-pro-themes` on your Flarum server.
2. From the forum root, run:
   ```bash
   composer config repositories.cryptoforex-pro-themes path ./extensions/cryptoforex/flarum-pro-themes
   composer require cryptoforex/flarum-pro-themes:* --prefer-source --no-update
   composer update
   php flarum cache:clear
   ```
3. Enable the extension in Admin → Extensions.

### Option B: Local Dev (symlink)
- Same as above but point the composer path repo to your local directory.

## Customize

- Edit `assets/cryptoforex-presets.json` to tweak or add presets. Each preset sets CSS variables.
- Edit `assets/cryptoforex-fonts.json` to add/remove fonts.
- Toggle Google Fonts in Admin if you prefer local/system fonts.
- Add custom variables in Admin → Pro Themes → Custom CSS Variables.

## Notes
- This ships with plain ES modules for admin/forum JS. In production, compile to `js/dist` per Flarum docs, or use Flarum's build tooling. For quick testing, you can use a simple bundler or point to these files with a basic build.
