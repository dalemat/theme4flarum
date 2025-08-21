console.log('Admin ready');
/* Admin settings page */
import app from 'flarum/admin/app';

app.initializers.add('cryptoforex-pro-themes-admin', () => {
  app.extensionData
    .for('cryptoforex/flarum-pro-themes')
    .registerSetting({
      setting: 'cryptoforex-pro-themes.defaultTheme',
      type: 'text',
      label: 'Default Theme ID',
      help: 'Must match an ID from presets.json'
    });
});
