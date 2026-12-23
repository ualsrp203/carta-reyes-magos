import { JINETES } from './jinetes.js';
import { REYES } from './textos.js';

export const F = {
  titulo: '"Grenze Gotisch"', carta: '"Almendra"', limpia: '"Rosario"', cole: '"Playwrite ES"',
  melchor: '"Pinyon Script"', gaspar: '"Herr Von Muellerhoff"', baltasar: '"Monsieur La Doulaise"'
};
export async function cargarFuentes() {
  await Promise.all(['600 40px "Grenze Gotisch"', '800 40px "Grenze Gotisch"', '400 40px "Almendra"', '700 40px "Almendra"', 'italic 400 40px "Almendra"',
    '400 40px "Rosario"', '700 40px "Rosario"', '400 40px "Playwrite ES"', '400 40px "Pinyon Script"', '400 40px "Herr Von Muellerhoff"', '400 40px "Monsieur La Doulaise"']
    .map(f => document.fonts.load(f, 'Añ¡á')));
}

const azar = s => () => (s = (s * 1664525 + 1013904223) >>> 0) / 4294967296;
const mezcla = (hex, con, k) => {
  const n = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16)), a = n(hex), b = n(con);
  return '#' + a.map((v, i) => Math.round(v + (b[i] - v) * k).toString(16).padStart(2, '0')).join('');
};
export const TINTA = '#2A1B12';
const caminos = JINETES.map(j => ({ ...j, p: new Path2D(j.d) }));
const JINETE = { baltasar: caminos[0], gaspar: caminos[1], melchor: caminos[2] };

/* Almendra une «st» con una ese antigua que un niño leería como «f»: el separador invisible lo evita. */
const legible = t => t.replace(/([sc])(?=t)/g, '$1\u200c');
/* Texto en una línea; si no cabe en max, encoge. */
export function T(c, txt, x, y, o) {
  let { t = 50, peso = '', f = F.carta, col = TINTA, al = 'left', max } = o; txt = legible(txt);
  c.textAlign = al; c.textBaseline = 'alphabetic'; c.fillStyle = col;
  const pon = () => { c.font = `${peso} ${t}px ${f}`; };
  pon(); if (max) while (c.measureText(txt).width > max && t > 12) { t *= 0.96; pon(); }
  c.fillText(txt, x, y); return { t, w: c.measureText(txt).width };
}
export function lineas(c, txt, ancho) {
  const out = [];
  for (const parte of txt.split('\n')) {
    let l = '';
    for (const p of parte.split(' ')) { const n = l ? l + ' ' + p : p; if (l && c.measureText(n).width > ancho) { out.push(l); l = p; } else l = n; }
    out.push(l);
  }
  return out;
}
/* Bloque de párrafos que se ajusta solo a la altura disponible. */
export function bloque(c, parrafos, x, y, ancho, alto, o) {
  const { f = F.carta, peso = '', col = TINTA, max = 58, min = 22, inter = 1.36, sep = 0.5, al = 'left', centro = false } = o || {};
  let t = max, L, h; parrafos = parrafos.map(legible);
  for (;;) {
    c.font = `${peso} ${t}px ${f}`; L = parrafos.map(p => lineas(c, p, ancho));
    h = L.reduce((s, l) => s + l.length * t * inter, 0) + (L.length - 1) * t * sep;
    if (h <= alto || t <= min) break; t -= 0.75;
  }
  c.fillStyle = col; c.textAlign = al; c.textBaseline = 'alphabetic';
  let yy = y + t * (inter * 0.5 + 0.36) + (centro ? Math.max(0, (alto - h) / 2) : 0);
  const xx = al === 'center' ? x + ancho / 2 : x;
  const filas = []; for (const l of L) { for (const s of l) { c.fillText(s, xx, yy); filas.push(yy); yy += t * inter; } yy += t * sep; }
  return { t, fin: yy - t * sep - t * inter, h, filas };
}

const memoria = new Map();
export function papel(c, w, h, modo) {
  if (modo === 'blanco') { c.fillStyle = '#fff'; c.fillRect(0, 0, w, h); return; }
  const k = 0.5, id = w + 'x' + h; let m = memoria.get(id);
  if (!m) {
    m = document.createElement('canvas'); m.width = w * k; m.height = h * k; const g = m.getContext('2d'), r = azar(11); g.scale(k, k);
    const b = g.createRadialGradient(w * .48, h * .45, w * .1, w * .5, h * .5, Math.hypot(w, h) * .56);
    b.addColorStop(0, '#FCF2D8'); b.addColorStop(.62, '#F6E5BD'); b.addColorStop(1, '#E3C382'); g.fillStyle = b; g.fillRect(0, 0, w, h);
    for (let i = 0; i < 46; i++) { const x = r() * w, y = r() * h, q = 60 + r() * 330, a = g.createRadialGradient(x, y, 0, x, y, q); a.addColorStop(0, `rgba(${r() > .5 ? '168,116,48' : '255,250,232'},${.05 + r() * .08})`); a.addColorStop(1, 'rgba(200,160,90,0)'); g.fillStyle = a; g.fillRect(x - q, y - q, q * 2, q * 2); }
    g.lineCap = 'round';
    for (let i = 0; i < 1500; i++) { const x = r() * w, y = r() * h, a = r() * 6.3, q = 6 + r() * 26; g.strokeStyle = `rgba(${r() > .4 ? '120,80,34' : '255,252,240'},${.04 + r() * .1})`; g.lineWidth = .8 + r() * 1.3; g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(x + Math.cos(a) * q, y + Math.sin(a) * q, x + Math.cos(a + .5) * q * 1.8, y + Math.sin(a + .5) * q * 1.8); g.stroke(); }
    memoria.set(id, m);
  }
  c.drawImage(m, 0, 0, w, h);
}

export function estrella8(c, x, y, r, col, giro = 0) { // khatim: dos cuadrados cruzados
  c.save(); c.translate(x, y); c.rotate(giro); c.fillStyle = col;
  for (const a of [0, Math.PI / 4]) { c.save(); c.rotate(a); const q = r * .765; c.fillRect(-q, -q, q * 2, q * 2); c.restore(); } c.restore();
}
/* Greca de estrellas y cruces, como un alicatado. */
export function greca(c, x, y, w, h, col, oro) {
  const n = Math.max(3, Math.round(w / (h * 1.12))), p = w / n;
  c.save(); c.beginPath(); c.rect(x, y, w, h); c.clip();
  for (let i = 0; i < n; i++) { const cx = x + p * (i + .5), cy = y + h / 2; estrella8(c, cx, cy, h * .46, col); estrella8(c, cx, cy, h * .24, oro); }
  c.fillStyle = oro; for (let i = 0; i <= n; i++) for (const s of [0, 1]) { const cx = x + p * i, cy = y + s * h, q = h * .2; c.beginPath(); c.moveTo(cx - q, cy); c.lineTo(cx, cy - q); c.lineTo(cx + q, cy); c.lineTo(cx, cy + q); c.fill(); }
  c.restore();
}
export function marco(c, w, h, col, oro, m = 62) {
  c.strokeStyle = oro; c.lineWidth = 5; c.strokeRect(m, m, w - m * 2, h - m * 2);
  c.strokeStyle = col; c.lineWidth = 11; c.strokeRect(m + 17, m + 17, w - m * 2 - 34, h - m * 2 - 34);
  for (const [x, y] of [[m + 14, m + 14], [w - m - 14, m + 14], [m + 14, h - m - 14], [w - m - 14, h - m - 14]]) { estrella8(c, x, y, 44, col); estrella8(c, x, y, 26, oro); }
}

export function cometa(c, x, y, r, linea) {
  c.save(); c.translate(x, y);
  if (!linea) {
    const g = c.createRadialGradient(0, 0, 0, 0, 0, r * 3.6); g.addColorStop(0, 'rgba(255,232,160,.75)'); g.addColorStop(.35, 'rgba(255,214,120,.22)'); g.addColorStop(1, 'rgba(255,214,120,0)'); c.fillStyle = g; c.fillRect(-r * 4, -r * 4, r * 8, r * 8);
    for (const [da, l, a] of [[-.05, 9.5, .5], [.06, 7.6, .42], [.17, 5.6, .32]]) { c.save(); c.rotate(Math.PI + .3 + da); const q = c.createLinearGradient(0, 0, r * l, 0); q.addColorStop(0, `rgba(255,226,140,${a})`); q.addColorStop(1, 'rgba(255,226,140,0)'); c.fillStyle = q; c.beginPath(); c.moveTo(0, -r * .34); c.lineTo(r * l, 0); c.lineTo(0, r * .34); c.fill(); c.restore(); }
  }
  c.beginPath(); for (let i = 0; i < 16; i++) { const a = i * Math.PI / 8 - Math.PI / 2, q = i % 2 ? r * .27 : (i % 4 ? r * .66 : r * 1.25); c.lineTo(Math.cos(a) * q, Math.sin(a) * q); } c.closePath();
  if (linea) { c.strokeStyle = '#222'; c.lineWidth = 5; c.fillStyle = '#fff'; c.fill(); c.stroke(); } else { c.fillStyle = '#FFE9A8'; c.fill(); }
  c.restore();
}
export function jinete(c, cual, x, suelo, alto, col, linea) { // x = izquierda; suelo = línea de las pezuñas
  const j = JINETE[cual], k = alto / 440; c.save(); c.translate(x, suelo - (j.y + j.h) * k); c.scale(k, k); c.translate(-j.x, 0);
  if (linea) { c.strokeStyle = '#222'; c.lineWidth = 4 / k; c.lineJoin = 'round'; c.fillStyle = '#fff'; c.fill(j.p); c.stroke(j.p); } else { c.fillStyle = col; c.fill(j.p); }
  c.restore(); return j.w * k;
}
export const caravana = rey => rey === 'gaspar' ? ['baltasar', 'melchor', 'gaspar'] : rey === 'baltasar' ? ['gaspar', 'melchor', 'baltasar'] : ['baltasar', 'gaspar', 'melchor'];

/* Cielo con la caravana. El propio papel hace de última duna. */
export function noche(c, x, y, w, h, rey, o = {}) {
  const { linea = false, titulo, sub, alto = h * .5 } = o, g = X => y + h - 46 - 40 * Math.sin((X - x) / w * 3.5 + .35) - 14 * Math.sin((X - x) / w * 9);
  const borde = (dy = 0) => { c.beginPath(); c.moveTo(x, y); c.lineTo(x + w, y); for (let i = 60; i >= 0; i--) { const X = x + w * i / 60; c.lineTo(X, g(X) + dy); } c.closePath(); };
  const R = azar(rey.length * 91 + 5);
  c.save(); borde(); c.clip();
  if (linea) { c.fillStyle = '#fff'; c.fillRect(x, y, w, h); }
  else {
    const s = c.createLinearGradient(0, y, 0, y + h); s.addColorStop(0, '#14236B'); s.addColorStop(.5, '#2F4BB4'); s.addColorStop(.8, '#8E7FC4'); s.addColorStop(1, '#F6B873'); c.fillStyle = s; c.fillRect(x, y, w, h);
  }
  for (let i = 0; i < (linea ? 26 : 120); i++) { const X = x + R() * w, Y = y + R() * h * .62, q = linea ? 9 + R() * 9 : 1.6 + R() * 3.6; if (linea) { c.strokeStyle = '#222'; c.lineWidth = 3; c.beginPath(); for (let k = 0; k < 4; k++) { const a = k * Math.PI / 4; c.moveTo(X - Math.cos(a) * q, Y - Math.sin(a) * q); c.lineTo(X + Math.cos(a) * q, Y + Math.sin(a) * q); } c.stroke(); } else { c.fillStyle = `rgba(255,250,225,${.45 + R() * .55})`; c.beginPath(); c.arc(X, Y, q, 0, 7); c.fill(); } }
  for (const [d, a, col] of [[.2, 34, '#6E63B0'], [.11, 26, '#C98A73']]) { c.beginPath(); c.moveTo(x, y + h); for (let i = 0; i <= 50; i++) { const X = x + w * i / 50; c.lineTo(X, y + h * (1 - d) - 46 - a * Math.sin(i / 50 * 5.2 + d * 20)); } c.lineTo(x + w, y + h); c.closePath(); if (linea) { c.fillStyle = '#fff'; c.fill(); c.strokeStyle = '#222'; c.lineWidth = 4; c.stroke(); } else { c.fillStyle = col; c.fill(); } }
  cometa(c, x + w * .855, y + h * .3, h * .115, linea);
  c.restore();
  if (linea) { borde(); c.strokeStyle = '#222'; c.lineWidth = 5; c.stroke(); }
  const orden = caravana(rey); let X = x + w * .1;
  orden.forEach(k => { const q = alto / 440 * JINETE[k].w; jinete(c, k, X, g(X + q * .5) + 9, alto, rey === 'todos' || k === rey ? '#FFD566' : '#0D1A52', linea); X += q + w * .035; });
  if (titulo) { const col = linea ? '#222' : '#FFF4D2'; T(c, titulo, x + 62, y + h * .185, { t: h * .155, peso: '600', f: F.titulo, col, max: w * .6 }); if (sub) T(c, sub, x + 66, y + h * .275, { t: h * .066, peso: 'italic', col, max: w * .55 }); }
}

export function corona(c, x, y, w, col) {
  const h = w * .62; c.save(); c.translate(x - w / 2, y - h / 2); c.fillStyle = col; c.beginPath(); c.moveTo(w * .06, h * .74); c.lineTo(0, h * .2); c.lineTo(w * .26, h * .46); c.lineTo(w * .5, 0); c.lineTo(w * .74, h * .46); c.lineTo(w, h * .2); c.lineTo(w * .94, h * .74); c.closePath(); c.fill(); c.fillRect(w * .06, h * .82, w * .88, h * .18);
  for (const [a, b] of [[0, .16], [.5, -.04], [1, .16]]) { c.beginPath(); c.arc(a * w, b * h, w * .055, 0, 7); c.fill(); } c.restore();
}
export function lacre(c, x, y, r, col, letra, cinta = true) {
  c.save(); c.translate(x, y);
  if (cinta) for (const [a, k] of [[.42, 1], [-.3, .92]]) { c.save(); c.rotate(a); c.fillStyle = mezcla(col, '#000000', .28); c.beginPath(); c.moveTo(-r * .26, 0); c.lineTo(r * .26, 0); c.lineTo(r * .26, r * 1.75 * k); c.lineTo(0, r * 1.52 * k); c.lineTo(-r * .26, r * 1.75 * k); c.fill(); c.restore(); }
  const mancha = k => { c.beginPath(); for (let i = 0; i < 72; i++) { const a = i / 72 * Math.PI * 2, q = r * k * (1 + .035 * Math.sin(3 * a + 1) + .03 * Math.sin(5 * a + 2.2) + .014 * Math.sin(11 * a)); c.lineTo(Math.cos(a) * q, Math.sin(a) * q); } c.closePath(); };
  c.save(); c.shadowColor = 'rgba(50,15,10,.42)'; c.shadowBlur = r * .16; c.shadowOffsetY = r * .06; mancha(1);
  const g = c.createRadialGradient(-r * .36, -r * .42, r * .05, 0, 0, r * 1.08); g.addColorStop(0, mezcla(col, '#ffffff', .4)); g.addColorStop(.42, col); g.addColorStop(1, mezcla(col, '#000000', .42)); c.fillStyle = g; c.fill(); c.restore();
  const claro = mezcla(col, '#ffffff', .42), oscuro = mezcla(col, '#000000', .5), medio = mezcla(col, '#000000', .14), d = r * .018;
  for (const [e, q] of [[oscuro, -d], [claro, d]]) { c.strokeStyle = e; c.lineWidth = r * .03; c.beginPath(); c.arc(q, q, r * .76, 0, 7); c.stroke(); }
  c.fillStyle = medio; c.beginPath(); c.arc(0, 0, r * .745, 0, 7); c.fill();
  const l = letra.length > 1 ? r * .5 : r * .92;
  for (const [e, q] of [[oscuro, -d * 1.4], [claro, d * 1.2], [mezcla(col, '#ffffff', .13), 0]]) { corona(c, q, -r * .36 + q, r * .56, e); T(c, letra, q, r * (letra.length > 1 ? .34 : .5) + q, { t: l, peso: '700', f: F.titulo, col: e, al: 'center' }); }
  c.restore();
}
const letraDe = r => r === 'todos' ? 'MGB' : REYES[r].nombre[0];
export function selloDe(c, x, y, r, rey, cinta) { lacre(c, x, y, r, REYES[rey].lacre, letraDe(rey), cinta); }

export function firma(c, rey, x, y, t, col, al = 'left') {
  const k = { melchor: 1, gaspar: 1.42, baltasar: 1.05 }[rey]; c.save();
  const m = T(c, REYES[rey].nombre, x, y, { t: t * k, f: F[rey], col: col || REYES[rey].tinta, al });
  const a = al === 'center' ? x - m.w / 2 : x; c.strokeStyle = col || REYES[rey].tinta; c.lineWidth = t * .022; c.lineCap = 'round'; c.beginPath(); c.moveTo(a + m.w * .02, y + t * .3); c.bezierCurveTo(a + m.w * .4, y + t * .16, a + m.w * .85, y + t * .2, a + m.w * 1.05, y + t * .1); c.bezierCurveTo(a + m.w * 1.12, y + t * .06, a + m.w * .95, y + t * .36, a + m.w * .55, y + t * .3); c.stroke(); c.restore(); return m.w;
}
export function sello(c, x, y, w, rey) { // sello de correos dentado con matasellos
  const h = w * 1.24, n = 9, m = 11, r = w / n / 3.1; c.save(); c.translate(x, y); c.fillStyle = '#fff'; c.shadowColor = 'rgba(0,0,0,.25)'; c.shadowBlur = 8;
  c.beginPath(); c.rect(0, 0, w, h); c.fill(); c.shadowBlur = 0; c.fillStyle = '#F6E5BD';
  const q = w * .09; c.save(); c.beginPath(); c.rect(q, q, w - q * 2, h - q * 2); c.clip(); const s = c.createLinearGradient(0, 0, 0, h); s.addColorStop(0, '#14236B'); s.addColorStop(.75, '#5E63BE'); s.addColorStop(1, '#F6B873'); c.fillStyle = s; c.fillRect(0, 0, w, h); cometa(c, w * .7, h * .28, w * .1); c.fillStyle = '#A8663C'; c.beginPath(); c.moveTo(0, h * .8); c.quadraticCurveTo(w * .5, h * .7, w, h * .82); c.lineTo(w, h); c.lineTo(0, h); c.fill();
  const k = rey === 'todos' ? 'melchor' : rey; jinete(c, k, w * .22, h * .79, h * .43, '#0D1A52'); c.restore();
  T(c, 'Correo Real', w / 2, h * .93, { t: w * .125, peso: '700', f: F.titulo, col: '#fff', al: 'center' }); c.restore();
  c.save(); c.strokeStyle = 'rgba(20,25,60,.62)'; c.lineWidth = w * .022; c.translate(x - w * .2, y + h * .86); c.rotate(-.12); for (const q2 of [.42, .32]) { c.beginPath(); c.arc(0, 0, w * q2, 0, 7); c.stroke(); }
  T(c, '5 ENE', 0, -w * .01, { t: w * .15, peso: '700', f: F.limpia, col: 'rgba(20,25,60,.7)', al: 'center' }); T(c, '2027', 0, w * .15, { t: w * .13, peso: '700', f: F.limpia, col: 'rgba(20,25,60,.7)', al: 'center' });
  for (let i = -2; i <= 2; i++) { c.beginPath(); for (let k2 = 0; k2 <= 30; k2++) c.lineTo(-w * .46 - k2 * w * .036, i * w * .12 + Math.sin(k2 * .8) * w * .03); c.stroke(); } c.restore();
}
