/* Forum Theme Picker (User Control) */
console.log("CryptoForex Pro Themes forum picker loaded");

app.initializers.add('cryptoforex-pro-themes', () => {
  const baseUrl = app.forum.attribute('baseUrl');
  const link = document.createElement('link');
  link.rel = 'stylesheet';
  link.href = baseUrl + '/assets/extensions/cryptoforex-pro-themes/fonts.css';
  document.head.appendChild(link);

  // Theme + font configs
  fetch(baseUrl + '/assets/extensions/cryptoforex-pro-themes/presets.json').then(r=>r.json()).then(presets => {
    fetch(baseUrl + '/assets/extensions/cryptoforex-pro-themes/fonts.json').then(r=>r.json()).then(fonts => {
      // Apply saved or default
      const saved = localStorage.getItem('cfxt.theme') || presets[0].id;
      applyTheme(saved, presets);
      const savedFont = localStorage.getItem('cfxt.font') || fonts[0].id;
      applyFont(savedFont, fonts);

      // Inject a simple quick switcher in header (fallback if no custom UI)
      const header = document.querySelector('.Header-secondary') || document.body;
      if (header) {
        const wrap = document.createElement('div');
        wrap.className = 'cfx-quick-switcher';
        const sel = document.createElement('select');
        presets.forEach(p => { const o = document.createElement('option'); o.value=p.id; o.textContent=p.name; if(p.id===saved) o.selected=true; sel.appendChild(o); });
        sel.onchange = () => { localStorage.setItem('cfxt.theme', sel.value); applyTheme(sel.value, presets); };
        const selF = document.createElement('select');
        fonts.forEach(f => { const o = document.createElement('option'); o.value=f.id; o.textContent=f.name; if(f.id===savedFont) o.selected=true; selF.appendChild(o); });
        selF.onchange = () => { localStorage.setItem('cfxt.font', selF.value); applyFont(selF.value, fonts); };
        wrap.append('Theme:', sel, ' Font:', selF);
        header.appendChild(wrap);
      }

      function applyTheme(id, presets) {
        const p = presets.find(x => x.id===id) || presets[0];
        if (!p) return;
        const root = document.documentElement;
        Object.entries(p.vars).forEach(([k,v]) => root.style.setProperty(k, v));
        root.setAttribute('data-cfx-theme', p.id);
      }

      function applyFont(id, fonts) {
        const f = fonts.find(x => x.id===id) || fonts[0];
        const fam = f.family || 'Inter, ui-sans-serif, system-ui, -apple-system, Segoe UI, Roboto, Helvetica, Arial';
        document.documentElement.style.setProperty('--cfxt-font-family', fam);
      }
    });
  });
});
