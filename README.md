# CryptoForex Pro Themes — Option A (User + Admin)

- Flarum 1.8 compatible
- 50+ theme presets (resources/config/presets.json)
- 60+ fonts (manifest at resources/config/fonts.json)
- Local font loading via /assets/extensions/cryptoforex-pro-themes/fonts.css

## Install
1. Upload this folder to: `extensions/cryptoforex/flarum-pro-themes`
2. From Flarum root:
   ```bash
   composer config repositories.cryptoforex-pro-themes path ./extensions/cryptoforex/flarum-pro-themes
   composer require cryptoforex/flarum-pro-themes:* --prefer-source --no-update
   composer update
   php flarum cache:clear
   ```
3. Enable in Admin → Extensions.

## Fonts (Local)
This extension references local `.woff2` files in `public/fonts/`. To fetch and bundle the 60 fonts:

```bash
php extensions/cryptoforex/flarum-pro-themes/bin/fetch-fonts.php
php flarum cache:clear
```

After running, Flarum will publish assets to `/assets/extensions/cryptoforex-pro-themes/` including `fonts.css` and the `.woff2` files.

## Modes
- Option A: includes a simple user theme + font picker injected in the header.
- Option B: admin-only; set `cryptoforex-pro-themes.defaultTheme` in Admin settings.
