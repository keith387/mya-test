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
  }

  // Marks the right tab when the page switches views without reloading (Overview / Price Outlook).
  function setActive(id) {
    document.querySelectorAll('#site-top .as-tab').forEach((a) => {
      const href = a.getAttribute('href');
      const on = (id === 'home' && /#home$/.test(href)) || (id === 'overview' && /#tab-overview$/.test(href)) || (id === 'data' && /#tab-exports$/.test(href));
      if (on) a.setAttribute('aria-current', 'page'); else if (/^\.\/#/.test(href)) a.removeAttribute('aria-current');
    });
    const t = document.querySelector('#site-top .as-tabs'); if (t) t.classList.remove('open');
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
