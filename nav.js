// AgriSource site: draws the shared top bar into <header class="as-top" id="site-top">.
// SiteNav.render({ active, email, access, isAdmin, onSignOut })
(function () {
  const LOGO = 'https://agrisourceonline.com/wp-content/uploads/2026/01/agrisource_logo.jpeg';
  const TABS = [
    { id: 'home', label: 'Home', href: './#home' },
    { id: 'overview', label: 'MYA Overview', href: './#tab-overview' },
    { id: 'data', label: 'Market data', href: './#tab-exports', full: true },
    { id: 'crop', label: 'Crop insurance', href: './crop.html', full: true },
    { id: 'admin', label: 'Admin', href: 'admin.html', admin: true }
  ];
  // Phones and small tablets: an app-style bar of icons along the bottom of the screen.
  const SHORT = { home: 'Home', overview: 'MYA', data: 'Market data', crop: 'Crop ins.' };
  const ICON = {
    home: '<path d="M3 10.5 12 3l9 7.5"/><path d="M5 9.5V20h5v-6h4v6h5V9.5"/>',
    overview: '<path d="M3 3v18h18"/><path d="m6 15 4-5 4 3 6-7"/>',
    data: '<path d="M4 20V11"/><path d="M10 20V5"/><path d="M16 20v-7"/><path d="M22 20H2"/>',
    crop: '<path d="M12 21V10"/><path d="M12 13c-4.5 0-7-2.5-7-7 4.5 0 7 2.5 7 7Z"/><path d="M12 10c0-4 2.2-6.5 7-7 0 4.5-2.5 7-7 7Z"/>'
  };
  const BNAV_CSS = `
.as-bnav{display:none}
@media (max-width:820px){
 html.as-has-bnav body{padding-bottom:calc(64px + env(safe-area-inset-bottom))}
 html.as-has-bnav .as-burger,html.as-has-bnav .as-tabs{display:none!important}
 .as-bnav{display:flex;position:fixed;left:0;right:0;bottom:0;z-index:60;background:#fff;border-top:1px solid #e3e2e2;box-shadow:0 -2px 12px rgba(0,0,0,.06);padding:4px 4px env(safe-area-inset-bottom);font-family:system-ui,-apple-system,"Segoe UI",Roboto,sans-serif}
 .as-bnav a{flex:1;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:3px;min-height:56px;padding:4px 2px;color:#6b6a6b;text-decoration:none;font-size:11.5px;font-weight:600;letter-spacing:.01em;border-radius:10px;-webkit-tap-highlight-color:transparent}
 .as-bnav svg{width:24px;height:24px;fill:none;stroke:currentColor;stroke-width:1.9;stroke-linecap:round;stroke-linejoin:round}
 .as-bnav a[aria-current="page"]{color:#d8070e}
 .as-bnav a[aria-current="page"]::before{content:"";position:absolute;top:0;width:28px;height:3px;border-radius:0 0 3px 3px;background:#d8070e}
 .as-bnav a{position:relative}
 nav.as-bnav a,nav.as-bnav a[aria-current]{background:none;border:0;box-shadow:none;outline-offset:-2px;white-space:nowrap}
 nav.as-bnav a:active{background:#f6f6f5}
 html.as-has-bnav #toast{bottom:calc(76px + env(safe-area-inset-bottom))!important}
}
@media print{.as-bnav{display:none!important}}`;
  function framedTall() { try { if (window.top === window.self) return false; } catch (e) {} return window.innerHeight > (screen.height || 900) * 1.25; }
  function renderBottom(o) {
    document.getElementById('as-bnav')?.remove();
    if (framedTall()) { document.documentElement.classList.remove('as-has-bnav'); return; }
    if (!document.getElementById('as-bnav-css')) { const s = document.createElement('style'); s.id = 'as-bnav-css'; s.textContent = BNAV_CSS; document.head.append(s); }
    const bar = document.createElement('nav'); bar.id = 'as-bnav'; bar.className = 'as-bnav'; bar.setAttribute('aria-label', 'Site sections');
    TABS.filter((t) => !t.admin && (!t.full || o.access === 'full')).forEach((t) => {
      const a = document.createElement('a'); a.href = t.href; a.dataset.id = t.id;
      a.innerHTML = `<svg viewBox="0 0 24 24" aria-hidden="true">${ICON[t.id] || ''}</svg><span>${SHORT[t.id] || t.label}</span>`;
      a.setAttribute('aria-label', t.label);
      if (t.id === o.active) a.setAttribute('aria-current', 'page');
      a.addEventListener('click', () => { if (a.getAttribute('aria-current') === 'page' && t.id !== 'crop') setTimeout(() => window.scrollTo({ top: 0, behavior: 'smooth' }), 0); });
      bar.append(a);
    });
    document.body.append(bar);
    document.documentElement.classList.add('as-has-bnav');
  }
  const el = (tag, props, kids) => { const e = Object.assign(document.createElement(tag), props || {}); (kids || []).forEach((k) => e.append(k)); return e; };

  function render(o) {
    const top = document.getElementById('site-top');
    if (!top) return;
    top.className = 'as-top';
    top.replaceChildren();
    const inner = el('div', { className: 'as-top-in' });

    const logo = el('a', { className: 'as-logo', href: './#home', title: 'AgriSource' });
    const img = el('img', { src: LOGO, alt: 'AgriSource' });
    img.onerror = () => img.replaceWith(el('span', { className: 'as-word', textContent: 'AgriSource' }));
    logo.append(img);

    const tabs = el('nav', { className: 'as-tabs', 'aria-label': 'Site sections' });
    TABS.filter((t) => (!t.admin || o.isAdmin) && (!t.full || o.access === 'full')).forEach((t) => {
      const a = el('a', { className: 'as-tab', href: t.href, textContent: t.label });
      if (t.id === o.active) a.setAttribute('aria-current', 'page');
      tabs.append(a);
    });

    const burger = el('button', { className: 'as-burger', type: 'button', textContent: 'Menu' });
    burger.setAttribute('aria-label', 'Show sections');
    burger.onclick = () => tabs.classList.toggle('open');

    const me = el('div', { className: 'as-me' });
    const btn = el('button', { type: 'button' });
    btn.setAttribute('aria-haspopup', 'true');
    const name = el('span', { className: 'as-name', textContent: o.email || '' });
    const badge = el('span', { className: 'as-badge', textContent: 'Basic access' });
    const av = el('span', { className: 'as-avatar', textContent: (o.email || '?')[0] });
    btn.append(name);
    if (o.access && o.access !== 'full') btn.append(badge);
    btn.append(av);
    const menu = el('div', { className: 'as-menu', role: 'menu' });
    menu.append(el('div', { className: 'as-who', textContent: 'Signed in as ' + (o.email || '') + (o.access === 'full' ? ' · full access' : ' · basic access') }));
    if (o.isAdmin) menu.append(el('a', { className: 'as-mi', href: 'admin.html', textContent: 'Admin: users and data' }));
    const out = el('button', { className: 'as-mi', type: 'button', textContent: 'Sign out' });
    out.onclick = () => o.onSignOut && o.onSignOut();
    menu.append(out);
    btn.onclick = (e) => { e.stopPropagation(); menu.classList.toggle('open'); };
    document.addEventListener('click', () => menu.classList.remove('open'));
    me.append(btn, menu);

    inner.append(logo, tabs, el('div', { className: 'as-spacer' }), me, burger);
    top.append(inner);
    top.classList.remove('shell-hide');
    renderBottom(o);
  }

  // Marks the right tab when the page switches views without reloading (Overview / Price Outlook).
  function setActive(id) {
    document.querySelectorAll('#site-top .as-tab').forEach((a) => {
      const href = a.getAttribute('href');
      const on = (id === 'home' && /#home$/.test(href)) || (id === 'overview' && /#tab-overview$/.test(href)) || (id === 'data' && /#tab-exports$/.test(href));
      if (on) a.setAttribute('aria-current', 'page'); else if (/^\.\/#/.test(href)) a.removeAttribute('aria-current');
    });
    const t = document.querySelector('#site-top .as-tabs'); if (t) t.classList.remove('open');
    document.querySelectorAll('#as-bnav a').forEach((a) => { if (a.dataset.id === id) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current'); });
  }
  function setActiveOld(id) {
    document.querySelectorAll('#site-top .as-tab').forEach((a) => {
      const on = (id === 'overview' && /#overview$/.test(a.getAttribute('href'))) || (id === 'outlook' && /#outlook$/.test(a.getAttribute('href')));
      if (on) a.setAttribute('aria-current', 'page'); else if (/^\.\/#/.test(a.getAttribute('href'))) a.removeAttribute('aria-current');
    });
    const t = document.querySelector('#site-top .as-tabs'); if (t) t.classList.remove('open');
  }

  // Asks Supabase where the signed-in person stands. Returns {session, ok, access, isAdmin} or null when signed out.
  async function account(sb) {
    const { data: { session } } = await sb.auth.getSession();
    if (!session) return null;
    const { data: st, error } = await sb.rpc('my_account_status');
    if (!error && st) return { session, ok: !!(st.approved && st.has_password !== false), access: st.access === 'full' ? 'full' : 'basic', isAdmin: !!st.is_admin };
    const { data } = await sb.from('approved_users').select('approved').eq('user_id', session.user.id).maybeSingle();
    return { session, ok: !!(data && data.approved), access: 'full', isAdmin: false };
  }

  window.SiteNav = { render, setActive, account };
})();
