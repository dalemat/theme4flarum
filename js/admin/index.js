import app from 'flarum/admin/app';

const EXT = 'cryptoforex-pro-themes';

function loadPresets() {
  return fetch(app.forum.attribute('baseUrl') + '/assets/cryptoforex-presets.json')
    .then(r => r.json())
    .catch(() => []);
}

app.initializers.add(EXT, async () => {
  const presets = await loadPresets();

  app.extensionData
    .for(EXT)
    .registerSetting({
      setting: 'cryptoforex-pro-themes.defaultTheme',
      type: 'select',
      label: 'Default Theme',
      options: Object.fromEntries(presets.map(p => [p.id, p.name])),
      help: 'Default theme for guests and new users.'
    })
    .registerSetting({
      setting: 'cryptoforex-pro-themes.enableGoogleFonts',
      type: 'boolean',
      label: 'Enable Google Fonts',
      help: 'Loads fonts from Google Fonts CDN. Disable if you prefer local/system fonts.'
    })
    .registerSetting({
      setting: 'cryptoforex-pro-themes.enabledPresets',
      type: 'text',
      label: 'Enabled Presets (comma-separated IDs)',
      help: 'Leave empty to enable all. Example: gecko,night,emerald'
    })
    .registerSetting({
      setting: 'cryptoforex-pro-themes.brandPrimary',
      type: 'text',
      label: 'Brand Primary Color',
      placeholder: '#3b82f6',
    })
    .registerSetting({
      setting: 'cryptoforex-pro-themes.brandAccent',
      type: 'text',
      label: 'Brand Accent Color',
      placeholder: '#f59e0b',
    })
    .registerSetting({
      setting: 'cryptoforex-pro-themes.borderRadius',
      type: 'select',
      label: 'Global Border Radius',
      options: { xs: 'XS', sm: 'SM', md: 'MD', lg: 'LG', xl: 'XL', '2xl': '2XL' },
      help: 'Sets default rounding across components.'
    })
    .registerSetting({
      setting: 'cryptoforex-pro-themes.density',
      type: 'select',
      label: 'Component Density',
      options: { compact: 'Compact', cozy: 'Cozy', comfortable: 'Comfortable' },
    })
    .registerSetting({
      setting: 'cryptoforex-pro-themes.customCSS',
      type: 'textarea',
      label: 'Custom CSS Variables',
      help: 'Define CSS variables like --cfx-card-shadow: 0 6px 22px rgba(0,0,0,.15);'
    });

  // Add a link in Appearance page footer
  app.extensionData.for(EXT).registerPage(() => {
    const div = document.createElement('div');
    div.innerHTML = `<div class="cfx-admin-card">
      <h3>Pro Themes</h3>
      <p>50+ presets, 60+ fonts, per-user overrides via header switcher.</p>
      <p>Upload <code>assets/cryptoforex-presets.json</code> to customize presets.</p>
    </div>`;
    return div;
  });
});
