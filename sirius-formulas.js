// SIRIUS · Motor de fórmulas de los campos «Cálculo» (etapa EQ-2 · DEC-314 · 28/11/2026).
// Lee la fórmula tal como la guarda Formularios: {campo}, + − × ÷ / * -, paréntesis, MAX(a, b, …), MIN(a, b, …), AÑO(HOY()),
// SUMA({grilla}.columna) y DEPRECIACION_EQUIPO(año de puesta en servicio, año de fabricación, horómetro).
// window.SiriusFormula.evaluar(texto, ctx) → número o null. ctx: { valor(clave) → número|null, grilla(clave, columna) → [números], anio() → año actual }.
// Un dato vacío deja vacío el resultado (null), salvo SUMA (suma lo que haya; sin filas es 0) y el horómetro de DEPRECIACION_EQUIPO (vacío = 0).
// Una fórmula que no se puede leer (texto descriptivo) devuelve null y se informa con SiriusFormula.valida(texto).
// DEPRECIACION_EQUIPO: años = año actual − (año de puesta en servicio o, si falta, año de fabricación); devuelve el porcentaje total de
// SiriusEquipos.depreciacion (tabla de SIRIUS_EQUIPOS.valores.depreciacion, con el ajuste por horas y el piso). Sin ningún año: null.
(function () {
  'use strict';
  if (window.SiriusFormula) return;
  const OPS = { '+': '+', '-': '-', '−': '-', '–': '-', '*': '*', '×': '*', 'x': null, '/': '/', '÷': '/' };
  function tokens(s) { const out = [], t = String(s || ''); let i = 0;
    while (i < t.length) { const ch = t[i];
      if (/\s/.test(ch)) { i++; continue; }
      if (ch === '{') { const j = t.indexOf('}', i); if (j < 0) throw new Error('llave sin cerrar'); const k = t.slice(i + 1, j).trim(); i = j + 1; let col = null;
        if (t[i] === '.') { const m = /^\.([A-Za-zÁÉÍÓÚÑáéíóúñ0-9_ ()]+?)(?=[\s)+\-−–*×/÷,]|$)/.exec(t.slice(i)); if (m) { col = m[1].trim(); i += m[0].length; } }
        out.push({ t: 'campo', k, col }); continue; }
      if (/[0-9]/.test(ch)) { const m = /^[0-9]+(?:[.,][0-9]+)?/.exec(t.slice(i)); out.push({ t: 'num', v: Number(m[0].replace(',', '.')) }); i += m[0].length; continue; }
      if (OPS[ch]) { out.push({ t: 'op', v: OPS[ch] }); i++; continue; }
      if (ch === '(' || ch === ')' || ch === ',') { out.push({ t: ch }); i++; continue; }
      const m = /^[A-Za-zÁÉÍÓÚÑáéíóúñ_]+/.exec(t.slice(i)); if (m) { out.push({ t: 'fn', v: m[0].toUpperCase().normalize('NFD').replace(/[̀-ͯ]/g, '') }); i += m[0].length; continue; }
      throw new Error('carácter no válido: ' + ch); }
    return out; }
  // Árbol: { n: número } · { c: clave, col } · { op, a, b } · { neg } · { fn, args }
  function parse(tx) { let p = 0; const peek = () => tx[p], next = () => tx[p++];
    const prim = () => { const x = next(); if (!x) throw new Error('fórmula incompleta');
      if (x.t === 'num') return { n: x.v }; if (x.t === 'campo') return { c: x.k, col: x.col };
      if (x.t === 'op' && x.v === '-') return { neg: prim() };
      if (x.t === '(') { const e = expr(); if (!peek() || peek().t !== ')') throw new Error('paréntesis sin cerrar'); next(); return e; }
      if (x.t === 'fn') { if (!peek() || peek().t !== '(') throw new Error('falta «(» después de ' + x.v); next(); const args = []; if (peek() && peek().t === ')') { next(); return { fn: x.v, args }; }
        for (;;) { args.push(expr()); const y = next(); if (!y) throw new Error('paréntesis sin cerrar'); if (y.t === ')') break; if (y.t !== ',') throw new Error('se esperaba «,»'); } return { fn: x.v, args }; }
      throw new Error('fórmula no válida'); };
    const term = () => { let a = prim(); while (peek() && peek().t === 'op' && (peek().v === '*' || peek().v === '/')) { const o = next().v; a = { op: o, a, b: prim() }; } return a; };
    const expr = () => { let a = term(); while (peek() && peek().t === 'op' && (peek().v === '+' || peek().v === '-')) { const o = next().v; a = { op: o, a, b: term() }; } return a; };
    const r = expr(); if (p < tx.length) throw new Error('sobra texto en la fórmula'); return r; }
  const CACHE = {};
  function compilar(s) { const k = String(s || ''); if (CACHE[k] !== undefined) return CACHE[k]; let r = null; try { r = k.trim() ? parse(tokens(k)) : null; } catch (e) { r = null; } CACHE[k] = r; return r; }
  function anioActual() { const SE = window.SiriusEquipos, E = window.SIRIUS_EJEMPLO || {}; return SE && SE.anioActual ? SE.anioActual() : E.ahora ? E.ahora().getFullYear() : new Date().getFullYear(); }
  function depreciacionEquipo(servicio, fabricacion, horometro, anio) { const base = servicio != null && servicio > 0 ? servicio : fabricacion != null && fabricacion > 0 ? fabricacion : null; if (base == null) return null;
    const SE = window.SiriusEquipos, anios = Math.max(0, (anio || anioActual()) - base); if (!SE || !SE.depreciacion) return null; return SE.depreciacion(anios, horometro || 0).total; }
  function ev(n, ctx) { if (!n) return null;
    if (n.n != null) return n.n;
    if (n.c != null) { if (n.col) return null; const v = ctx.valor(n.c); return v == null || isNaN(v) ? null : Number(v); }
    if (n.neg) { const a = ev(n.neg, ctx); return a == null ? null : -a; }
    if (n.op) { const a = ev(n.a, ctx), b = ev(n.b, ctx); if (a == null || b == null) return null; if (n.op === '+') return a + b; if (n.op === '-') return a - b; if (n.op === '*') return a * b; return b === 0 ? null : a / b; }
    if (n.fn) { const f = n.fn, A = n.args;
      if (f === 'HOY') return { hoy: true };
      if (f === 'ANO' || f === 'ANIO') { const x = A[0]; if (x && x.fn === 'HOY') return ctx.anio ? ctx.anio() : anioActual(); const v = ev(x, ctx); return v == null ? null : v; }
      if (f === 'MAX' || f === 'MIN') { const vs = A.map((x) => ev(x, ctx)); if (!vs.length || vs.some((x) => x == null)) return null; return f === 'MAX' ? Math.max.apply(null, vs) : Math.min.apply(null, vs); }
      if (f === 'SUMA') { const x = A[0]; if (x && x.c != null && x.col) { const L = ctx.grilla ? ctx.grilla(x.c, x.col) : []; return (L || []).reduce((s, y) => s + (y == null || isNaN(y) ? 0 : Number(y)), 0); } const vs = A.map((y) => ev(y, ctx)); return vs.reduce((s, y) => s + (y || 0), 0); }
      if (f === 'DEPRECIACION_EQUIPO') { const vs = A.map((x) => ev(x, ctx)); return depreciacionEquipo(vs[0], vs[1], vs[2], ctx.anio ? ctx.anio() : null); }
      return null; }
    return null; }
  function evaluar(s, ctx) { const n = compilar(s); if (!n) return null; const r = ev(n, ctx || { valor: () => null }); return typeof r === 'number' && isFinite(r) ? r : null; }
  function valida(s) { return !!compilar(s); }
  // Claves de campo que usa la fórmula (para saber qué la recalcula).
  function claves(s) { const out = []; try { tokens(s).forEach((x) => { if (x.t === 'campo' && out.indexOf(x.k) < 0) out.push(x.k); }); } catch (e) { /* nada */ } return out; }
  window.SiriusFormula = { evaluar, valida, claves, depreciacionEquipo, anioActual };
})();
