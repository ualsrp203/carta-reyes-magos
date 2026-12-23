import { REYES, carta, plural, nombres as separa, nombreJunto, PISTAS, PISTAS_DEFECTO } from './textos.js';
import { F, T, TINTA, bloque, lineas, papel, marco, greca, noche, jinete, estrella8, cometa, corona, selloDe, firma, sello } from './arte.js';

export const A4 = [2100, 2970], A4H = [2970, 2100];
const limpia = t => (t || '').replace(/\s+/g, ' ').trim();
export const nombres = d => { const n = separa(d); return n.length ? n : ['']; };
const nombreO = (d, alt = '') => nombreJunto(d) || alt;
const tintaDe = d => REYES[d.rey].tinta, oro = '#D79A1E';
const raya = (c, x, y, w, col = '#9A7A45', g = 3) => { c.strokeStyle = col; c.lineWidth = g; c.beginPath(); c.moveTo(x, y); c.lineTo(x + w, y); c.stroke(); };
const LETRA = { oriente: { f: F.carta, max: 58, inter: 1.36 }, cole: { f: F.cole, max: 42, inter: 2.02, sep: .3 }, mayus: { f: F.limpia, peso: '600', max: 46, inter: 1.46, sep: .55 } };

export function pCarta(c, d) {
  const [W, H] = A4, k = carta(d), tinta = tintaDe(d), my = d.letra === 'mayus' ? t => t.toUpperCase() : t => t;
  papel(c, W, H, d.fondo); marco(c, W, H, tinta, oro);
  noche(c, 122, 122, W - 244, 640, d.rey, { titulo: 'Correo Real de Oriente', sub: d.rey === 'todos' ? 'Carta de Sus Majestades los Reyes Magos' : 'Carta de Su Majestad el Rey ' + REYES[d.rey].nombre, alto: 292 });
  if (d.soloFondo) return;
  const fl = d.letra === 'oriente' ? { f: F.carta, peso: 'italic' } : LETRA[d.letra];
  T(c, my(k.fecha), W - 230, 850, { t: d.letra === 'cole' ? 32 : 44, f: fl.f, peso: fl.peso || '', al: 'right', col: '#5B4530', max: 1300 });
  if (d.generico) { const q = T(c, 'Para', 230, 988, { t: 112, peso: '700', col: tinta }); raya(c, 230 + q.w + 30, 996, 980, tinta, 4); } else T(c, my(k.saludo), 230, 988, { t: d.letra === 'cole' ? 76 : 112, f: d.letra === 'oriente' ? F.carta : LETRA[d.letra].f, peso: d.letra === 'cole' ? '' : '700', col: tinta, max: 1640 });
  const cuerpo = k.parrafos.concat(k.posdata ? [k.posdata] : []).map(my);
  const texto = bloque(c, cuerpo, 230, 1040, 1640, 1290, { ...LETRA[d.letra], min: 24 });
  T(c, my('Con cariño,'), 230, 2432, { t: d.letra === 'cole' ? 42 : 58, f: fl.f, peso: fl.peso || '' });
  if (d.rey === 'todos') { firma(c, 'melchor', 470, 2550, 140); firma(c, 'gaspar', 960, 2600, 140); firma(c, 'baltasar', 300, 2760, 140); }
  else { firma(c, d.rey, 500, 2622, 225, tinta); T(c, 'Rey ' + REYES[d.rey].nombre + (d.cuando === 'seis' ? ', de puntillas por el salón' : ', de camino por el desierto'), 232, 2776, { t: 42, peso: 'italic', col: '#5B4530' }); }
  if (!d.sinSello) selloDe(c, 1640, 2520, 158, d.rey); return texto;
}

/* Plantilla para que escriban los niños */
export function pPlantilla(c, d, colorear = false) {
  const [W, H] = A4, tinta = colorear ? '#222222' : '#1C3796', o = colorear ? '#222222' : oro; papel(c, W, H, colorear ? 'blanco' : d.fondo);
  if (colorear) { c.strokeStyle = '#222'; c.lineWidth = 6; c.strokeRect(70, 70, W - 140, H - 140); c.lineWidth = 3; c.strokeRect(92, 92, W - 184, H - 184); } else marco(c, W, H, tinta, o);
  noche(c, 122, 122, W - 244, 700, 'todos', { titulo: 'Queridos Reyes Magos:', alto: 330, linea: colorear });
  const L = (t, x, y, hasta) => { const q = T(c, t, x, y, { t: 62, peso: '700', col: tinta }); if (hasta) raya(c, x + q.w + 22, y + 10, hasta - x - q.w - 22, colorear ? '#777' : '#9A7A45', 4); };
  L('Me llamo', 230, 960, 1290); L('y tengo', 1330, 960, 1690); T(c, 'años.', 1712, 960, { t: 62, peso: '700', col: tinta });
  L('Este año me he portado:', 230, 1110);
  [['muy bien', 1], ['bien', .45], ['regular', -.15]].forEach(([t, s], i) => { const x = 1010 + i * 330, y = 1092; c.strokeStyle = tinta; c.lineWidth = 6; c.beginPath(); c.arc(x, y, 44, 0, 7); c.stroke(); c.fillStyle = tinta; for (const q of [-1, 1]) { c.beginPath(); c.arc(x + q * 15, y - 12, 5.5, 0, 7); c.fill(); } c.beginPath(); c.moveTo(x - 20, y + 14); c.quadraticCurveTo(x, y + 14 + 20 * s, x + 20, y + 14); c.stroke(); T(c, t, x, y + 104, { t: 42, al: 'center', col: tinta }); });
  L('Lo que mejor he hecho es', 230, 1330, 1870); raya(c, 230, 1450, 1640, colorear ? '#777' : '#9A7A45', 4);
  L('Me gustaría pediros:', 230, 1610);
  for (let i = 0; i < 5; i++) { const y = 1730 + i * 122; if (colorear) { c.save(); c.translate(258, y - 16); cometa(c, 0, 0, 26, true); c.restore(); } else { estrella8(c, 258, y - 16, 28, tinta); estrella8(c, 258, y - 16, 15, o); } raya(c, 320, y + 10, 1550, colorear ? '#777' : '#9A7A45', 4); }
  L('Y para los demás:', 230, 2360, 1870); raya(c, 230, 2480, 1640, colorear ? '#777' : '#9A7A45', 4);
  L('Os dejaré:', 230, 2630); ['agua para los camellos', 'algo dulce', 'mis zapatos'].reduce((x, t) => { c.strokeStyle = tinta; c.lineWidth = 5; c.strokeRect(x, 2588, 46, 46); return x + 66 + T(c, t, x + 62, 2630, { t: 50, col: tinta }).w + 50; }, 560);
  L('Firmado:', 230, 2790, 1200); if (!colorear) selloDe(c, 1660, 2752, 92, 'todos', false);
}

/* ---------- Pack ---------- */
function pSobre(c, d) {
  const [W, H] = A4, tinta = tintaDe(d); c.fillStyle = '#fff'; c.fillRect(0, 0, W, H);
  const x0 = 240, w = 1620, yF = 100, y1 = 580, y2 = 1720, y3 = 2820;
  const silueta = () => { c.beginPath(); c.moveTo(x0, y1); c.lineTo(x0 + 330, yF + 40); c.quadraticCurveTo(x0 + 380, yF, x0 + 450, yF); c.lineTo(x0 + w - 450, yF); c.quadraticCurveTo(x0 + w - 380, yF, x0 + w - 330, yF + 40); c.lineTo(x0 + w, y1); c.lineTo(x0 + w, y2); c.lineTo(x0 + w + 170, y2 + 80); c.lineTo(x0 + w + 170, y3 - 80); c.lineTo(x0 + w, y3); c.lineTo(x0, y3); c.lineTo(x0 - 170, y3 - 80); c.lineTo(x0 - 170, y2 + 80); c.lineTo(x0, y2); c.closePath(); };
  c.save(); silueta(); c.clip(); papel(c, W, H, d.fondo); c.fillStyle = 'rgba(255,255,255,.75)'; c.fillRect(0, y2, x0, H); c.fillRect(x0 + w, y2, 300, H); c.restore();
  // cara
  c.strokeStyle = tinta; c.lineWidth = 8; c.strokeRect(x0 + 44, y1 + 44, w - 88, y2 - y1 - 88); greca(c, x0 + 70, y2 - 122, w - 140, 52, tinta, oro);
  sello(c, x0 + w - 390, y1 + 96, 260, d.rey);
  T(c, 'Para', x0 + 130, y1 + 440, { t: 60, peso: 'italic', col: '#5B4530' });
  const n = nombreO(d); if (n) T(c, n, x0 + 130, y1 + 605, { t: 150, peso: '700', col: tinta, max: 1180 }); else raya(c, x0 + 130, y1 + 605, 1050, '#9A7A45', 4);
  T(c, 'Casa de los zapatos preparados', x0 + 130, y1 + 720, { t: 62 }); const ci = limpia(d.ciudad); if (ci) T(c, ci, x0 + 130, y1 + 808, { t: 72, peso: '700', max: 1200 }); else raya(c, x0 + 130, y1 + 822, 800, '#9A7A45', 4);
  T(c, 'Entregar en mano antes de que amanezca', x0 + 130, y1 + 915, { t: 46, peso: 'italic', col: '#5B4530' });
  // reverso y solapa, del revés porque se doblan
  c.save(); c.translate(x0 + w, y3); c.rotate(Math.PI); T(c, 'Remiten', w / 2, 690, { t: 54, peso: 'italic', al: 'center', col: '#5B4530' }); T(c, 'Sus Majestades los Reyes Magos', w / 2, 790, { t: 92, peso: '600', f: F.titulo, al: 'center', col: tinta }); T(c, 'Tercera tienda del campamento, bajo la estrella. Oriente', w / 2, 870, { t: 48, al: 'center' }); greca(c, 70, 960, w - 140, 52, tinta, oro); c.restore();
  c.save(); c.translate(W / 2, yF + 190); c.rotate(Math.PI); selloDe(c, 0, 0, 120, d.rey, false); c.restore();
  silueta(); c.strokeStyle = '#555'; c.lineWidth = 4; c.stroke();
  c.setLineDash([26, 18]); c.lineWidth = 3; for (const y of [y1, y2]) raya(c, x0, y, w, '#555', 3); c.beginPath(); c.moveTo(x0, y2); c.lineTo(x0, y3); c.moveTo(x0 + w, y2); c.lineTo(x0 + w, y3); c.stroke(); c.setLineDash([]);
  for (const s of [-1, 1]) { c.save(); c.translate(s < 0 ? x0 - 75 : x0 + w + 95, (y2 + y3) / 2); c.rotate(-Math.PI / 2); T(c, 'Doblar hacia dentro y pegar', 0, 0, { t: 38, f: F.limpia, al: 'center', col: '#666' }); c.restore(); }
  T(c, 'Recorta por la línea continua y dobla por la discontinua. Cabe la carta doblada en cuatro.', W / 2, 2900, { t: 38, f: F.limpia, al: 'center', col: '#555' });
}

function pCertificado(c, d) {
  const [W, H] = A4H, tinta = tintaDe(d), p = plural(d); papel(c, W, H, d.fondo); marco(c, W, H, tinta, oro);
  greca(c, 130, 130, W - 260, 78, tinta, oro); greca(c, 130, H - 208, W - 260, 78, tinta, oro);
  corona(c, W / 2, 322, 150, oro); T(c, 'Certificado de buen comportamiento', W / 2, 540, { t: 168, peso: '700', f: F.titulo, al: 'center', col: tinta, max: 2400 });
  T(c, 'Sus Majestades Melchor, Gaspar y Baltasar certifican que', W / 2, 680, { t: 68, peso: 'italic', al: 'center' });
  const n = nombreO(d); if (n) T(c, n, W / 2, 900, { t: 230, peso: '700', al: 'center', col: tinta, max: 2200 }); else raya(c, W / 2 - 800, 900, 1600, '#9A7A45', 5);
  bloque(c, [`${p ? 'se han portado' : 'se ha portado'} bien durante el año 2026, con sus días buenos y sus días regulares, como todo el mundo. Queda apuntado en el Libro Grande de los Reyes para que nadie lo olvide.`], W / 2 - 980, 965, 1960, 260, { max: 70, al: 'center', inter: 1.32 });
  T(c, 'Dado en el desierto, a 5 de enero de 2027', W / 2, 1310, { t: 54, peso: 'italic', al: 'center', col: '#5B4530' });
  [['melchor', 560], ['gaspar', 1190], ['baltasar', 1810]].forEach(([r, x]) => { firma(c, r, x, 1600, 170, null, 'center'); T(c, 'Rey ' + REYES[r].nombre, x, 1735, { t: 44, al: 'center', col: '#5B4530' }); });
  selloDe(c, W - 510, 1560, 150, d.rey);
}

export const pistasDe = d => (d.pistas && d.pistas.length === 7 ? d.pistas : PISTAS_DEFECTO).map(k => PISTAS.find(p => p[0] === k));
function tarjeta(c, x, y, w, h, i, d) {
  const L = pistasDe(d), fin = i === 7, tinta = tintaDe(d); c.save(); c.translate(x, y);
  c.strokeStyle = tinta; c.lineWidth = 8; c.strokeRect(52, 52, w - 104, h - 104); c.strokeStyle = oro; c.lineWidth = 4; c.strokeRect(70, 70, w - 140, h - 140); greca(c, 92, 92, w - 184, 54, tinta, oro);
  T(c, fin ? '¡Tesoro encontrado!' : 'Pista ' + (i + 1), w / 2, 290, { t: 122, peso: '700', f: F.titulo, al: 'center', col: tinta, max: w - 230 });
  if (fin) bloque(c, [`${plural(d) ? 'Habéis' : 'Has'} seguido las siete pistas sin rendir${plural(d) ? 'os' : 'te'}. Nosotros tardamos doce noches en seguir una sola estrella.`, `Lo que hay aquí es para ${plural(d) ? 'vosotros' : 'ti'}. ¡Feliz día de Reyes!`], 150, 350, w - 300, 560, { max: 68, al: 'center', centro: true });
  else { const v = L[i][2].split('\n'); let t = 74; do { t -= 1; c.font = `${t}px ${F.carta}`; } while (Math.max(...v.map(q => c.measureText(q).width)) > w - 236); bloque(c, v, 60, 380, w - 120, 520, { max: t, al: 'center', sep: .12, centro: true }); }
  if (fin) { firma(c, 'melchor', w * .3, 1070, 112, null, 'center'); firma(c, 'gaspar', w * .7, 1100, 104, null, 'center'); firma(c, 'baltasar', w * .5, 1290, 112, null, 'center'); c.restore(); return; }
  const s = h - 178; c.strokeStyle = '#C9A15A'; c.lineWidth = 6; c.beginPath(); c.moveTo(110, s); c.quadraticCurveTo(w / 2, s - 40, w - 110, s); c.stroke(); jinete(c, ['melchor', 'gaspar', 'baltasar'][i % 3], w / 2 - 120, s - 14, 250, tinta); c.restore();
}
const pPistas = desde => (c, d) => { const [W, H] = A4; papel(c, W, H, d.fondo); for (let i = 0; i < 4; i++) tarjeta(c, (i % 2) * W / 2, (i >> 1) * H / 2, W / 2, H / 2, desde + i, d); c.setLineDash([22, 18]); raya(c, 0, H / 2, W, '#777'); c.beginPath(); c.moveTo(W / 2, 0); c.lineTo(W / 2, H); c.stroke(); c.setLineDash([]); };

function pEtiquetas(c, d) {
  const [W, H] = A4, N = nombres(d), R = ['melchor', 'gaspar', 'baltasar']; papel(c, W, H, d.fondo); const w = W / 2, h = H / 4;
  for (let i = 0; i < 8; i++) {
    const x = (i % 2) * w, y = (i >> 1) * h, r = R[i % 3], t = REYES[r].tinta, n = N[Math.floor(i / (N.length > 1 ? 1 : 8)) % N.length];
    c.save(); c.translate(x + 40, y + 40); const a = w - 80, b = h - 80; c.beginPath(); c.moveTo(120, 0); c.lineTo(a, 0); c.lineTo(a, b); c.lineTo(120, b); c.lineTo(0, b - 130); c.lineTo(0, 130); c.closePath(); c.fillStyle = d.fondo === 'blanco' ? '#fff' : '#FFF8E6'; c.fill(); c.strokeStyle = t; c.lineWidth = 8; c.stroke();
    c.beginPath(); c.arc(92, b / 2, 26, 0, 7); c.fillStyle = '#fff'; c.fill(); c.lineWidth = 5; c.stroke(); greca(c, 165, b - 86, a - 210, 46, t, oro);
    T(c, 'Para', 170, 122, { t: 46, peso: 'italic', col: '#5B4530' }); if (n) T(c, n, 170, 236, { t: 112, peso: '700', col: t, max: a - 300 }); else raya(c, 170, 240, a - 440);
    T(c, 'de parte de', 170, 312, { t: 46, peso: 'italic', col: '#5B4530' }); firma(c, r, 175, 478, 112, t); jinete(c, r, a - 262, b - 110, 250, t); c.restore();
  }
}

function huella(c, x, y, r, col, giro = 0) { c.save(); c.translate(x, y); c.rotate(giro); c.fillStyle = col; for (const s of [-1, 1]) { c.save(); c.scale(s, 1); c.beginPath(); c.moveTo(r * .05, r * .62); c.bezierCurveTo(r * .04, r * .1, r * .02, -r * .55, r * .3, -r * .98); c.bezierCurveTo(r * .62, -r * .78, r * .86, -r * .1, r * .74, r * .45); c.bezierCurveTo(r * .66, r * .86, r * .16, r * .96, r * .05, r * .62); c.fill(); c.restore(); } c.restore(); }
function pCamellos(c, d) {
  const [W, H] = A4, p = plural(d), n = nombreO(d); papel(c, W, H, d.fondo); for (const [x, y, g] of [[270, 250, -.3], [1840, 230, .4], [1700, 2560, .2], [380, 2620, -.5], [1050, 2790, .1]]) huella(c, x, y, 120, 'rgba(120,78,34,.2)', g);
  T(c, 'Nota de los camellos', W / 2, 460, { t: 170, peso: '700', f: F.titulo, al: 'center', col: tintaDe(d) }); T(c, '(la escribe un paje, que nosotros no tenemos dedos)', W / 2, 555, { t: 54, peso: 'italic', al: 'center', col: '#5B4530' });
  bloque(c, [n ? `${n}: gracias por el agua. Estaba en su punto: mojada.` : 'Gracias por el agua. Estaba en su punto: mojada.', `Hemos subido hasta aquí sin hacer ruido, que con cuatro patas cada uno tiene su mérito. Si ${p ? 'encontráis' : 'encuentras'} alguna huella, ha sido Canela, la camella de Gaspar, que nunca se limpia los pies.`, `Perdón por las migas. Y si falta una galleta, no sabemos nada.`, `Nos ha gustado mucho ${p ? 'vuestra' : 'tu'} casa. Huele a gente que se quiere.`, `Hasta el año que viene. ${p ? 'Guardadnos' : 'Guárdanos'} el sitio junto a los zapatos.`], 260, 680, 1580, 1180, { max: 74, inter: 1.4, sep: .7 });
  const s = 2360; c.strokeStyle = '#C9A15A'; c.lineWidth = 7; c.beginPath(); c.moveTo(220, s); c.quadraticCurveTo(W / 2, s - 60, W - 220, s); c.stroke();
  [['baltasar', 300, 'Farruco'], ['gaspar', 850, 'Canela'], ['melchor', 1380, 'Duna']].forEach(([r, x, t]) => { jinete(c, r, x, s - 26, 400, REYES[r].tinta); T(c, t, x + 170, s + 90, { t: 62, peso: '700', al: 'center', col: REYES[r].tinta }); });
}
function pHuellas(c) {
  const [W, H] = A4; c.fillStyle = '#fff'; c.fillRect(0, 0, W, H); T(c, 'Plantilla de huellas de camello', W / 2, 200, { t: 110, peso: '700', f: F.titulo, al: 'center', col: '#333' });
  bloque(c, ['Recorta la parte gris y quédate con el hueco. Apoya la hoja en el suelo, espolvorea harina o azúcar glas con un colador y levántala con cuidado. Cinco o seis huellas desde la ventana hasta los zapatos bastan.'], 230, 240, 1640, 240, { f: F.limpia, max: 46, al: 'center', col: '#444' });
  huella(c, W / 2, 1090, 480, '#C9C9C9'); huella(c, W / 2, 2200, 480, '#C9C9C9'); T(c, 'No la uses sobre alfombras ni suelos que se manchen con facilidad.', W / 2, 2880, { t: 40, f: F.limpia, al: 'center', col: '#666' });
}
function pAlbaran(c, d) {
  const [W, H] = A4, tinta = tintaDe(d); papel(c, W, H, d.fondo); marco(c, W, H, tinta, oro); corona(c, 330, 300, 190, oro); T(c, 'Albarán de entrega real', 470, 330, { t: 140, peso: '700', f: F.titulo, col: tinta }); T(c, 'Reparto especial de la noche del 5 de enero', 474, 415, { t: 54, peso: 'italic', col: '#5B4530' });
  const fila = (e, v, y) => { const q = T(c, e, 230, y, { t: 52, peso: '700', col: tinta }); if (v) T(c, v, 230 + q.w + 26, y, { t: 56, max: 1580 - q.w }); else raya(c, 230 + q.w + 26, y + 8, 1600 - q.w); };
  fila('Número:', '2027 / 0105', 590); fila('Destino:', nombreO(d), 680); fila('Lugar:', limpia(d.ciudad), 770); fila('Transporte:', 'tres camellos, uno de ellos roncando', 860);
  const y0 = 960, it = limpia(d.pedido) && !d.limite ? limpia(d.pedido).replace(/[.;]+$/, '').split(/\s*,\s*(?:(?:y|e)\s+)?|\s+(?:y|e)\s+/).map(t => t.replace(/^(?:el|la|los|las|un|una|unos|unas)\s+/i, '')).filter(Boolean).slice(0, 8) : []; c.fillStyle = tinta; c.fillRect(230, y0, 1640, 96); T(c, 'Cant.', 262, y0 + 66, { t: 50, peso: '700', col: '#fff' }); T(c, 'Descripción', 480, y0 + 66, { t: 50, peso: '700', col: '#fff' }); T(c, 'Revisado', 1600, y0 + 66, { t: 50, peso: '700', col: '#fff' });
  for (let i = 0; i < 9; i++) { const y = y0 + 96 + i * 112; raya(c, 230, y + 112, 1640); if (i < it.length) { T(c, '1', 300, y + 78, { t: 58 }); T(c, it[i][0].toUpperCase() + it[i].slice(1), 480, y + 78, { t: 58, max: 1050 }); } else if (i === it.length) { T(c, '3', 300, y + 78, { t: 58 }); T(c, 'Abrazos de Rey (no se ven, pero van dentro)', 480, y + 78, { t: 54, max: 1050 }); } c.strokeStyle = tinta; c.lineWidth = 5; c.strokeRect(1690, y + 32, 52, 52); if (i <= it.length) { c.lineWidth = 9; c.beginPath(); c.moveTo(1698, y + 58); c.lineTo(1714, y + 76); c.lineTo(1752, y + 22); c.stroke(); } }
  c.strokeStyle = tinta; c.lineWidth = 5; c.strokeRect(230, y0, 1640, 96 + 9 * 112); c.beginPath(); for (const x of [440, 1560]) { c.moveTo(x, y0); c.lineTo(x, y0 + 96 + 9 * 112); } c.stroke();
  bloque(c, ['No se admiten devoluciones de abrazos. Las sonrisas se entregan sin garantía de duración, pero suelen repetirse.'], 230, 2120, 1640, 160, { max: 50, peso: 'italic', col: '#5B4530' });
  T(c, 'Entregado por', 230, 2400, { t: 50, peso: '700', col: tinta }); firma(c, d.rey === 'todos' ? 'melchor' : d.rey, 260, 2640, 165); T(c, 'Recibido por', 1010, 2400, { t: 50, peso: '700', col: tinta }); raya(c, 1010, 2640, 560); selloDe(c, 1740, 2600, 120, d.rey, false);
}
function pPlan(c, d) {
  const [W, H] = A4, f = F.limpia, tinta = '#1C3796'; c.fillStyle = '#fff'; c.fillRect(0, 0, W, H); T(c, 'Plan para los mayores', 180, 260, { t: 150, peso: '700', f: F.titulo, col: tinta }); T(c, 'Esta hoja no la dejes a la vista.', 184, 340, { t: 52, f, col: '#444' });
  const caja = (t, L, y, alto) => { T(c, t, 180, y, { t: 58, peso: '700', f, col: tinta }); let yy = y + 82; for (const l of L) { c.strokeStyle = tinta; c.lineWidth = 4; c.strokeRect(184, yy - 34, 38, 38); c.font = `400 44px ${f}`; for (const s of lineas(c, l, 1650)) { T(c, s, 250, yy, { t: 44, f, col: '#222' }); yy += 58; } yy += 12; } };
  caja('Antes del día 5', ['Imprime la carta y el pack. En papel de 100 a 160 gramos parecen de verdad.', 'Recorta y monta el sobre. Mete la carta doblada en cuatro.', 'Recorta las ocho tarjetas de la búsqueda del tesoro y las etiquetas.'], 460);
  caja('La noche del 5, cuando duerman', ['Bebe parte del agua y deja migas. Coloca al lado la nota de los camellos.', 'Marca cinco o seis huellas desde la ventana hasta los zapatos.', 'Esconde las pistas según la tabla y deja la carta sobre los zapatos con el albarán y el certificado.'], 860);
  T(c, 'Dónde va cada pista', 180, 1320, { t: 58, peso: '700', f, col: tinta }); const L = pistasDe(d), y0 = 1370; c.fillStyle = '#E8EDFF'; c.fillRect(180, y0, 1740, 86); T(c, 'Tarjeta', 210, y0 + 58, { t: 44, peso: '700', f, col: tinta }); T(c, 'Dónde la escondes', 620, y0 + 58, { t: 44, peso: '700', f, col: tinta });
  for (let i = 0; i < 8; i++) { const y = y0 + 86 + i * 88; T(c, i === 7 ? '¡Tesoro encontrado!' : 'Pista ' + (i + 1), 210, y + 58, { t: 44, f, col: '#222' }); T(c, i === 0 ? 'Dentro del sobre, con la carta' : L[i - 1][1] + (i === 7 ? ', con los regalos' : ''), 620, y + 58, { t: 44, f, col: '#222', max: 1270 }); raya(c, 180, y + 88, 1740, '#C6CDE8'); }
  caja('La mañana del 6', ['Dale la carta y deja que lea la primera pista en voz alta.', 'Si se atasca, ayuda con «frío, frío» y «caliente, caliente».', 'Haz la foto con el certificado: es la que se guarda.'], 2290);
}

export const PACK = [
  { id: 'carta', t: 'Carta', f: pCarta, m: A4 }, { id: 'sobre', t: 'Sobre para recortar', f: pSobre, m: A4 }, { id: 'certificado', t: 'Certificado', f: pCertificado, m: A4H },
  { id: 'pistas1', t: 'Búsqueda del tesoro', f: pPistas(0), m: A4 }, { id: 'pistas2', t: 'Búsqueda del tesoro', f: pPistas(4), m: A4 }, { id: 'etiquetas', t: 'Etiquetas de regalo', f: pEtiquetas, m: A4 },
  { id: 'camellos', t: 'Nota de los camellos', f: pCamellos, m: A4 }, { id: 'huellas', t: 'Huellas de camello', f: pHuellas, m: A4 }, { id: 'albaran', t: 'Albarán de entrega', f: pAlbaran, m: A4 }, { id: 'plan', t: 'Plan para los mayores', f: pPlan, m: A4 }
];
export const PLANTILLAS = [{ id: 'plantilla', t: 'Carta para escribir', f: (c, d) => pPlantilla(c, d, false), m: A4 }, { id: 'colorear', t: 'Carta para colorear', f: (c, d) => pPlantilla(c, d, true), m: A4 }];

export function pinta(pag, d, escala, lienzo) {
  const cv = lienzo || document.createElement('canvas'), w = Math.round(pag.m[0] * escala), h = Math.round(pag.m[1] * escala); if (cv.width !== w || cv.height !== h) { cv.width = w; cv.height = h; }
  const c = cv.getContext('2d'); c.setTransform(escala, 0, 0, escala, 0, 0); c.clearRect(0, 0, pag.m[0], pag.m[1]); c.save(); cv.texto = pag.f(c, d); c.restore(); return cv;
}
