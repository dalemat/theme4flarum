import app from 'flarum/forum/app';
import { extend } from 'flarum/common/extend';
import HeaderSecondary from 'flarum/forum/components/HeaderSecondary';
import Button from 'flarum/common/components/Button';
import Dropdown from 'flarum/common/components/Dropdown';

const EXT = 'cryptoforex-pro-themes';

function loadJSON(url) {
  return fetch(url).then(r => r.json());
}

function ensureLink(href, id) {
  if (document.getElementById(id)) return;
  const link = document.createElement('link');
  link.rel = 'stylesheet';
  link.href = href;
  link.id = id;
  document.head.appendChild(link);
}

function applyVars(vars) {
  const root = document.documentElement;
  Object.entries(vars).forEach(([k, v]) => root.style.setProperty(k, v));
}

function loadTheme(themeId, presets, fonts, enableGoogleFonts) {
  const preset = presets.find(p => p.id === themeId) || presets[0];
  if (!preset) return;
  applyVars(preset.vars);
  document.documentElement.setAttribute('data-cfx-theme', preset.id);

  // Fonts
  const font = window.localStorage.getItem('cfxt.font') || app.session?.user?.attribute('cryptoThemes')?.font;
  const fontFallback = 'Inter, ui-sans-serif, system-ui, -apple-system, Segoe UI, Roboto, Helvetica, Arial, Apple Color Emoji, Segoe UI Emoji';
  const chosen = fonts.find(f => f.id === font) || fonts[0];
  const family = chosen ? chosen.css : fontFallback;
  document.documentElement.style.setProperty('--cfxt-font-family', family);

  if (enableGoogleFonts && chosen?.google) {
    ensureLink(`https://fonts.googleapis.com/css2?family=${encodeURIComponent(chosen.google)}:wght@300;400;500;600;700;800;900&display=swap`, 'cfxt-google-font');
  }
}

app.initializers.add(EXT, async () => {
  const baseUrl = app.forum.attribute('baseUrl');
  const presets = await loadJSON(baseUrl + '/assets/cryptoforex-presets.json').catch(() => []);
  const fonts = await loadJSON(baseUrl + '/assets/cryptoforex-fonts.json').catch(() => []);
  const enableGoogleFonts = !!app.forum.attribute('cryptoforex-pro-themes.enableGoogleFonts');

  // Default theme from settings
  const defaultTheme = app.forum.attribute('cryptoforex-pro-themes.defaultTheme') || (presets[0]?.id);

  // Load initial theme
  const savedTheme = (app.session?.user?.attribute('cryptoThemes')?.theme) || window.localStorage.getItem('cfxt.theme') || defaultTheme;
  loadTheme(savedTheme, presets, fonts, enableGoogleFonts);

  // Apply user-specific settings (fontSize, radius, density)
  const userPrefs = app.session?.user?.attribute('cryptoThemes') || {};
  const fontSize = userPrefs.fontSize || window.localStorage.getItem('cfxt.fontSize') || 'md';
  const radius = userPrefs.radius || window.localStorage.getItem('cfxt.radius') || 'md';
  const density = userPrefs.density || window.localStorage.getItem('cfxt.density') || 'comfortable';
  document.documentElement.setAttribute('data-cfxt-fontsize', fontSize);
  document.documentElement.setAttribute('data-cfxt-radius', radius);
  document.documentElement.setAttribute('data-cfxt-density', density);

  // Header switcher
  extend(HeaderSecondary.prototype, 'items', function (items) {
    items.add('cfxt-switcher', Dropdown.component({
      label: 'Theme',
      buttonClassName: 'Button Button--link',
      menuClassName: 'Dropdown-menu--right ThemeSwitcher',
      icon: 'fas fa-palette'
    }, [
      m('div.cfx-group', [
        m('div.cfx-title', 'Theme Presets'),
        m('div.cfx-preset-grid',
          presets.map(p => m(Button, {
            className: 'Button cfx-preset',
            onclick: () => {
              loadTheme(p.id, presets, fonts, enableGoogleFonts);
              if (app.session?.user) {
                app.session.user.savePreferences({'cryptoThemes.theme': p.id});
              } else {
                window.localStorage.setItem('cfxt.theme', p.id);
              }
            }
          }, p.name)))
      ]),
      m('hr'),
      m('div.cfx-group', [
        m('div.cfx-title', 'Font'),
        m('div.cfx-scroll', fonts.map(f => m(Button, {
          className: 'Button cfx-font',
          onclick: () => {
            if (app.session?.user) {
              app.session.user.savePreferences({'cryptoThemes.font': f.id});
            } else {
              window.localStorage.setItem('cfxt.font', f.id);
            }
            // Re-apply theme to swap the font family var
            const id = document.documentElement.getAttribute('data-cfx-theme');
            loadTheme(id, presets, fonts, enableGoogleFonts);
          }
        }, f.name)))
      ]),
      m('hr'),
      m('div.cfx-group', [
        m('div.cfx-title', 'Sizing & Density'),
        m('div.cfx-row', [
          m('label', 'Font Size'),
          m('select', {
            onchange: e => {
              const v = e.target.value;
              document.documentElement.setAttribute('data-cfxt-fontsize', v);
              if (app.session?.user) app.session.user.savePreferences({'cryptoThemes.fontSize': v});
              else localStorage.setItem('cfxt.fontSize', v);
            }
          }, ['sm','md','lg','xl'].map(v => m('option', {value:v, selected: v===fontSize}, v.toUpperCase())))
        ]),
        m('div.cfx-row', [
          m('label', 'Radius'),
          m('select', {
            onchange: e => {
              const v = e.target.value;
              document.documentElement.setAttribute('data-cfxt-radius', v);
              if (app.session?.user) app.session.user.savePreferences({'cryptoThemes.radius': v});
              else localStorage.setItem('cfxt.radius', v);
            }
          }, ['xs','sm','md','lg','xl','2xl'].map(v => m('option', {value:v, selected: v===radius}, v.toUpperCase())))
        ]),
        m('div.cfx-row', [
          m('label', 'Density'),
          m('select', {
            onchange: e => {
              const v = e.target.value;
              document.documentElement.setAttribute('data-cfxt-density', v);
              if (app.session?.user) app.session.user.savePreferences({'cryptoThemes.density': v});
              else localStorage.setItem('cfxt.density', v);
            }
          }, ['compact','cozy','comfortable'].map(v => m('option', {value:v, selected: v===density}, v[0].toUpperCase()+v.slice(1))))
        ])
      ]),
    ]));
  });
});
