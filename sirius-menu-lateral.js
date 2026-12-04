// SIRIUS · Menú lateral del Back-office (v1.0 · etapa UI-2 · 03/12/2026 · DEC-317, sistema de diseño de Aseguradora del Sur).
// Mismo menú que el SideNav del sistema de diseño (mismos props, clases ads-sidenav*, tokens --sidenav-* y comportamiento de los módulos), con la jerarquía de los submenús:
//   · expandido: los submenús van con sangría, alineados con el TEXTO del módulo (no con su ícono), agrupados por una línea vertical sutil; letra un punto más
//     pequeña (15 px) y en peso regular; el activo con el fondo de selección (--sidenav-sub-active-bg), el texto en el color principal del menú y su tramo de línea marcado;
//     las insignias (child.badge) alineadas a la derecha;
//   · contraído: los submenús salen en un panel flotante junto al módulo al pasar el cursor o al tocar su ícono (Enter o espacio con el teclado; Esc lo cierra).
// Cada sección con submenús se abre o se cierra por su cuenta (Solicitudes y Administración pueden quedar abiertas a la vez); la sección activa se abre sola.
// No cambia rutas ni permisos: onNavigate(módulo, submenú) como siempre; los ítems y sus permisos los arma el Back-office. Vale para todas las secciones con submenús.
(function () {
  'use strict';
  if (window.SiriusSideNav) return;
  const R = () => window.React, h = (...a) => R().createElement(...a);
  const DS = () => window.AseguradoraDelSurDesignSystem_4fbf29 || {};
  const ICON_X = 18, ICON_W = 22, GAP = 12, TEXT_X = ICON_X + ICON_W + GAP, LINE_X = ICON_X + ICON_W / 2; // el texto del módulo empieza en 52 px; la línea va al centro del ícono
  const icono = (icon, size) => { if (typeof icon !== 'string') return icon; const FI = DS().FeedbackIcon; return FI ? h(FI, { name: icon, size }) : null; };
  const caret = (down, color) => h('span', { 'aria-hidden': 'true', style: { width: 0, height: 0, flex: '0 0 auto', borderStyle: 'solid', borderWidth: down ? '5px 4px 0 4px' : '4px 0 4px 5px', borderColor: down ? `${color} transparent transparent transparent` : `transparent transparent transparent ${color}` } });
  const insignia = (b) => b ? h('span', { 'data-menu-insignia': '', style: { marginLeft: 'auto', flex: '0 0 auto', display: 'inline-flex', alignItems: 'center' } }, b) : null;

  // Un submenú (en la lista con sangría o en el panel flotante).
  function SubItem(p) { const c = p.child, on = p.on;
    return h('li', { role: p.rol ? 'none' : undefined, style: { position: 'relative' } },
      p.linea ? h('span', { 'aria-hidden': 'true', style: { position: 'absolute', left: LINE_X - 1, top: 0, bottom: 0, width: 2, background: on ? 'var(--sidenav-active-bg)' : 'transparent', borderRadius: 1 } }) : null,
      h('button', { type: 'button', role: p.rol || undefined, tabIndex: p.tabIndex, 'data-menu-sub': c.id, onClick: () => p.onNavigate && p.onNavigate(p.item.id, c.id), onKeyDown: p.onKeyDown, 'aria-current': on ? 'page' : undefined,
        className: `ads-sidenav__subitem${on ? ' ads-sidenav__subitem--active' : ''}`,
        style: { width: '100%', minHeight: 36, padding: p.linea ? `6px 18px 6px ${TEXT_X}px` : '6px 14px 6px 16px', border: 'none', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 8, textAlign: 'left',
          background: on ? 'var(--sidenav-sub-active-bg)' : 'transparent', color: on ? 'var(--sidenav-active-bg)' : 'var(--sidenav-sub-fg)', fontFamily: 'var(--font-brand)', fontSize: 15, fontWeight: 'var(--fw-regular)', lineHeight: 1.3,
          letterSpacing: '0.01em', transition: 'var(--transition-action)', boxSizing: 'border-box', borderRadius: p.linea ? 0 : 'var(--radius-sm)' },
        onMouseEnter: (e) => { if (!on) e.currentTarget.style.background = 'var(--sidenav-hover-bg)'; },
        onMouseLeave: (e) => { if (!on) e.currentTarget.style.background = 'transparent'; } },
        h('span', { style: { flex: '1 1 auto', minWidth: 0, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' } }, c.label), insignia(c.badge))); }

  function SiriusSideNav(props) {
    const { items = [], activeId, activeChildId, collapsed, defaultCollapsed = true, onCollapsedChange, onNavigate, logoCollapsed, logoExpanded, logoAlt = 'Aseguradora del Sur', ariaLabel = 'Menú principal', height = '100%', className = '', style = {} } = props;
    const React = R(), [innerCollapsed, setInnerCollapsed] = React.useState(defaultCollapsed), isCollapsed = collapsed ?? innerCollapsed;
    const [abiertos, setAbiertos] = React.useState(() => (activeId ? { [activeId]: true } : {})), [fly, setFly] = React.useState(null); // fly: { id, top, left }
    const uid = (React.useId ? React.useId() : 'sn').replace(/:/g, ''), navRef = React.useRef(null), btnRefs = React.useRef({}), flyRef = React.useRef(null), timer = React.useRef(null);
    const setCollapsed = (next) => { setFly(null); if (collapsed === undefined) setInnerCollapsed(next); onCollapsedChange && onCollapsedChange(next); };
    React.useEffect(() => { const it = items.find((x) => x.id === activeId); if (it && it.children && it.children.length) setAbiertos((o) => Object.assign({}, o, { [activeId]: true })); }, [activeId]); // la sección activa muestra sus submenús; cada sección se abre y cierra por su cuenta
    // Panel flotante (menú contraído): se ubica junto al módulo, dentro de la ventana.
    const abrirFly = (item) => { clearTimeout(timer.current); const b = btnRefs.current[item.id], n = navRef.current; if (!b || !n) return; const rb = b.getBoundingClientRect(), rn = n.getBoundingClientRect(), alto = 52 + item.children.length * 36 + 16;
      setFly({ id: item.id, left: Math.round(rn.right + 6), top: Math.round(Math.max(8, Math.min(rb.top, (window.innerHeight || 800) - alto - 8))) }); };
    const cerrarLuego = () => { clearTimeout(timer.current); timer.current = setTimeout(() => setFly(null), 180); };
    const cerrar = (volver) => { clearTimeout(timer.current); const id = fly && fly.id; setFly(null); if (volver && id && btnRefs.current[id]) btnRefs.current[id].focus(); };
    React.useEffect(() => { if (!fly) return undefined; const fuera = (e) => { const f = flyRef.current, b = btnRefs.current[fly.id]; if (f && f.contains(e.target)) return; if (b && b.contains(e.target)) return; setFly(null); };
      const esc = (e) => { if (e.key === 'Escape') cerrar(true); }; const mover = () => setFly(null);
      document.addEventListener('mousedown', fuera); document.addEventListener('keydown', esc); window.addEventListener('resize', mover);
      return () => { document.removeEventListener('mousedown', fuera); document.removeEventListener('keydown', esc); window.removeEventListener('resize', mover); }; }, [fly && fly.id]);
    React.useEffect(() => () => clearTimeout(timer.current), []);
    React.useEffect(() => { if (!isCollapsed && fly) setFly(null); }, [isCollapsed]);
    function onModule(item, teclado) { const hasChildren = !!(item.children && item.children.length);
      if (isCollapsed) { if (hasChildren) { if (fly && fly.id === item.id) cerrar(false); else { abrirFly(item); if (teclado) setTimeout(() => { const f = flyRef.current, x = f && f.querySelector('button'); if (x) x.focus(); }, 30); } return; }
        setCollapsed(false); setAbiertos((o) => Object.assign({}, o, { [item.id]: true })); onNavigate && onNavigate(item.id, null); return; } /* sin submenús: como el SideNav del sistema de diseño (expande y navega) */
      if (hasChildren) setAbiertos((o) => Object.assign({}, o, { [item.id]: !o[item.id] })); else onNavigate && onNavigate(item.id, null); }
    const flyItem = fly ? items.find((x) => x.id === fly.id) : null, flyId = uid + '-fly';
    const teclasFly = (e) => { if (e.key !== 'ArrowDown' && e.key !== 'ArrowUp') return; const L = [...(flyRef.current ? flyRef.current.querySelectorAll('button[data-menu-sub]') : [])], i = L.indexOf(document.activeElement); if (!L.length) return; e.preventDefault(); const j = e.key === 'ArrowDown' ? (i + 1) % L.length : (i - 1 + L.length) % L.length; L[j].focus(); };
    return h('nav', { ref: navRef, 'aria-label': ariaLabel, 'data-sirius-menu': isCollapsed ? 'contraido' : 'expandido', className: `ads-sidenav ads-sidenav--${isCollapsed ? 'collapsed' : 'expanded'} ${className}`.trim(),
        style: Object.assign({ position: 'relative', zIndex: 'var(--z-sidenav)', flex: '0 0 auto', width: isCollapsed ? 'var(--sidenav-width-collapsed)' : 'var(--sidenav-width-expanded)', height, background: 'var(--sidenav-bg)', borderRight: '1px solid var(--sidenav-border)',
          boxShadow: isCollapsed ? 'none' : 'var(--shadow-soft)', transition: 'width var(--dur-action) var(--ease-standard), box-shadow var(--dur-action) var(--ease-standard)', fontFamily: 'var(--font-brand)', boxSizing: 'border-box' }, style) },
      h('button', { type: 'button', onClick: () => setCollapsed(!isCollapsed), 'aria-expanded': !isCollapsed, 'aria-label': isCollapsed ? 'Expandir menú' : 'Contraer menú', className: 'ads-sidenav__toggle',
        style: { position: 'absolute', top: 56, right: 'calc(var(--sidenav-toggle-size) / -2)', zIndex: 2, width: 'var(--sidenav-toggle-size)', height: 'var(--sidenav-toggle-size)', borderRadius: 'var(--radius-pill)', border: '1px solid var(--border-subtle)', background: 'var(--white)', boxShadow: 'var(--shadow-sm)', color: 'var(--neutral-500)', cursor: 'pointer', padding: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', transition: 'var(--transition-action)' },
        onMouseEnter: (e) => { e.currentTarget.style.color = 'var(--color-secondary)'; }, onMouseLeave: (e) => { e.currentTarget.style.color = 'var(--neutral-500)'; } }, icono(isCollapsed ? 'chevronRight' : 'chevronLeft', 18)),
      h('div', { className: 'ads-sidenav__scroll', style: { height: '100%', overflowY: 'auto', overflowX: 'hidden', scrollbarWidth: 'none', msOverflowStyle: 'none', display: 'flex', flexDirection: 'column' } },
        h('div', { style: { height: 130, flex: '0 0 auto', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: isCollapsed ? '0 16px' : '0 28px', boxSizing: 'border-box' } },
          isCollapsed ? (logoCollapsed ? h('img', { src: logoCollapsed, alt: logoAlt, style: { height: 56, maxWidth: '100%' } }) : null)
            : logoExpanded ? h('img', { src: logoExpanded, alt: logoAlt, style: { width: '100%', maxHeight: 84, objectFit: 'contain' } }) : h('span', { style: { fontWeight: 'var(--fw-bold)', color: 'var(--text-strong)' } }, logoAlt)),
        h('ul', { role: 'list', style: { listStyle: 'none', margin: 0, padding: 0 } }, items.map((item) => {
          const active = item.id === activeId, hasChildren = !!(item.children && item.children.length), open = !isCollapsed && hasChildren && !!abiertos[item.id], subId = `${uid}-sub-${item.id}`, fg = active ? 'var(--sidenav-active-fg)' : 'var(--sidenav-fg)', flyOn = isCollapsed && fly && fly.id === item.id;
          return h('li', { key: item.id, onMouseEnter: isCollapsed && hasChildren ? () => abrirFly(item) : undefined, onMouseLeave: isCollapsed && hasChildren ? cerrarLuego : undefined },
            h('button', { type: 'button', ref: (el) => { btnRefs.current[item.id] = el; }, onClick: (e) => onModule(item, e.detail === 0),
                'aria-expanded': hasChildren ? (isCollapsed ? !!flyOn : open) : undefined, 'aria-haspopup': isCollapsed && hasChildren ? 'true' : undefined, 'aria-controls': hasChildren ? (isCollapsed ? (flyOn ? flyId : undefined) : subId) : undefined,
                'aria-current': active && !hasChildren ? 'page' : undefined, title: isCollapsed ? item.label : undefined, className: `ads-sidenav__item${active ? ' ads-sidenav__item--active' : ''}`,
                style: isCollapsed ? { width: '100%', minHeight: 92, padding: '18px 8px', border: 'none', cursor: 'pointer', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 8, background: active ? 'var(--sidenav-active-bg)' : flyOn ? 'var(--sidenav-hover-bg)' : 'transparent', color: fg, transition: 'var(--transition-action)', boxSizing: 'border-box' }
                  : { width: '100%', height: 64, padding: `0 24px 0 ${ICON_X}px`, border: 'none', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: GAP, textAlign: 'left', background: active ? 'var(--sidenav-active-bg)' : 'transparent', color: fg, transition: 'var(--transition-action)', boxSizing: 'border-box' },
                onMouseEnter: (e) => { if (!active) e.currentTarget.style.background = 'var(--sidenav-hover-bg)'; }, onMouseLeave: (e) => { if (!active && !flyOn) e.currentTarget.style.background = 'transparent'; } },
              h('span', { style: { display: 'inline-flex', width: isCollapsed ? undefined : ICON_W, justifyContent: 'center', color: 'inherit', opacity: active ? 1 : 0.85 } }, icono(item.icon, 22)),
              isCollapsed ? h('span', { style: { fontSize: 12, fontWeight: 'var(--fw-bold)', lineHeight: 1.6, letterSpacing: '0.02em', textAlign: 'center', color: 'inherit' } }, item.label)
                : h(React.Fragment, null, h('span', { style: { flex: 1, minWidth: 0, fontSize: active ? 17 : 16, fontWeight: active ? 'var(--fw-bold)' : 'var(--fw-semibold)', letterSpacing: '0.01em', color: 'inherit', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' } }, item.label), insignia(item.badge), hasChildren ? caret(open, active ? 'var(--white)' : 'var(--neutral-600)') : null)),
            open ? h('ul', { id: subId, role: 'list', 'data-menu-submenus': item.id, style: { position: 'relative', listStyle: 'none', margin: 0, padding: '6px 0 8px' } },
              h('li', { 'aria-hidden': 'true', role: 'presentation', style: { position: 'absolute', left: LINE_X, top: 6, bottom: 8, width: 1, background: 'var(--border-default, #D0D7E2)', pointerEvents: 'none' } }),
              item.children.map((child) => h(SubItem, { key: child.id, item, child, on: active && child.id === activeChildId, linea: true, onNavigate }))) : null); }))),
      flyItem ? h('div', { ref: flyRef, id: flyId, role: 'menu', 'aria-label': flyItem.label, 'data-menu-flotante': flyItem.id, onMouseEnter: () => clearTimeout(timer.current), onMouseLeave: cerrarLuego, onKeyDown: teclasFly,
          style: { position: 'fixed', left: fly.left, top: fly.top, zIndex: 'calc(var(--z-sidenav) + 1)', width: 264, maxWidth: 'calc(100vw - ' + (fly.left + 8) + 'px)', padding: '10px 8px', background: 'var(--white)', border: '1px solid var(--border-subtle)', borderRadius: 'var(--radius-md, 12px)', boxShadow: 'var(--shadow-md, 0 12px 20px rgba(1,30,65,.08))', boxSizing: 'border-box', fontFamily: 'var(--font-brand)', animation: 'siriusMenuFly var(--dur-action, 320ms) var(--ease-standard, ease-out)' } },
          h('style', null, '@keyframes siriusMenuFly{from{opacity:0;transform:translateX(-4px)}to{opacity:1;transform:none}}'),
          h('div', { style: { padding: '4px 16px 8px', fontSize: 13, fontWeight: 'var(--fw-bold)', letterSpacing: '0.04em', textTransform: 'uppercase', color: 'var(--text-muted)' } }, flyItem.label),
          h('ul', { role: 'none', style: { listStyle: 'none', margin: 0, padding: 0, display: 'flex', flexDirection: 'column', gap: 2 } }, flyItem.children.map((child) => h(SubItem, { key: child.id, item: flyItem, child, on: flyItem.id === activeId && child.id === activeChildId, rol: 'menuitem', linea: false,
            onNavigate: (m, c) => { setFly(null); onNavigate && onNavigate(m, c); } })))) : null);
  }
  window.SiriusSideNav = SiriusSideNav;
})();
