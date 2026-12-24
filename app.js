import { BUENAS, MEJORAS, PISTAS, PISTAS_DEFECTO, REYES, carta, plural } from './textos.js';
import { cargarFuentes } from './arte.js';
import { PACK, pinta } from './paginas.js';
import { hazPDF } from './pdf.js';
import { JINETES } from './jinetes.js';
import { TIENDA, PRECIO, HUELLA } from './config.js';

const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
const f = $('#carta'), CLAVE = 'correo-real';
const guarda = (k, v) => { try { localStorage.setItem(CLAVE + k, v); } catch { /* modo privado */ } };
const lee = k => { try { return localStorage.getItem(CLAVE + k); } catch { return null; } };

const fichas = (sitio, L, nombre) => { sitio.innerHTML = L.map(([k, t]) => `<label><input type="checkbox" name="${nombre}" value="${k}">${t}</label>`).join(''); };
fichas($('#buenas'), BUENAS, 'buenas'); fichas($('#mejoras'), MEJORAS, 'mejoras');
const svg = i => { const j = JINETES[i]; return `<svg viewBox="${j.x} ${j.y} ${j.w} ${j.h}" aria-hidden="true"><path d="${j.d}"/></svg>`; };
$$('.reyes label').forEach(l => { const r = l.querySelector('input').value; l.style.setProperty('--c', REYES[r].tinta); l.insertAdjacentHTML('afterbegin', r === 'todos' ? svg(2).replace('viewBox="', 'data-v="').replace(/data-v="[^"]*"/, 'viewBox="62 428 1126 448"').replace(/<path.*\/>/, JINETES.map(j => `<path d="${j.d}"/>`).join('')) : svg({ baltasar: 0, gaspar: 1, melchor: 2 }[r])); });

const previo = JSON.parse(lee('') || 'null');
if (previo) for (const [k, v] of Object.entries(previo)) { const e = f.elements[k]; if (!e) continue; if (Array.isArray(v)) $$(`[name="${k}"]`).forEach(x => { x.checked = v.includes(x.value); }); else if (e.type === 'checkbox') e.checked = v; else e.value = v; }
else { ['casa', 'valiente', 'abrazos'].forEach(k => { $(`[name=buenas][value=${k}]`).checked = true; }); $('[name=mejoras][value=recoger]').checked = true; }

let textoLibre = false;
export function datos() {
  const q = new FormData(f), v = k => (q.get(k) || '').toString();
  return { nombre: v('nombre'), trato: v('trato'), edad: v('edad'), rey: v('rey'), letra: v('letra'), fondo: v('fondo'), detalle: v('detalle'), pedido: v('pedido'), ciudad: v('ciudad'), mascota: v('mascota'), cuando: v('cuando'), tesoro: abierto() && $('#tesoro').checked, posdata: v('posdata'), limite: q.has('limite'), buenas: q.getAll('buenas'), mejoras: q.getAll('mejoras'), texto: textoLibre ? $('#texto').value : '', pistas: $$('.lugares select').map(s => s.value) };
}
const tope = (n, max) => { const c = $$(`[name=${n}]`), m = c.filter(x => x.checked).length; c.forEach(x => { x.disabled = !x.checked && m >= max; }); };
const lienzo = $('#lienzo');
function dibuja() {
  tope('buenas', 3); tope('mejoras', 2); const d = datos(); document.documentElement.style.setProperty('--rey', REYES[d.rey].tinta); document.documentElement.dataset.rey = d.rey;
  f.elements.detalle.placeholder = plural(d) ? 'aprendisteis a montar en bici sin ruedines' : 'aprendiste a montar en bici sin ruedines';
  const k = carta(d); if (!textoLibre) $('#texto').value = k.parrafos.join('\n\n');
  pinta(PACK[0], d, Math.min(.66, Math.max(.36, lienzo.clientWidth * Math.min(2, devicePixelRatio || 1) / 2100)), lienzo);
  lienzo.setAttribute('aria-label', `Carta: ${k.saludo} ${k.parrafos.join(' ')}`);
  const { texto, pistas, tesoro, ...resto } = d; guarda('', JSON.stringify(resto)); $('#texto-auto').hidden = !textoLibre;
}
let t1, t2; const pronto = () => { clearTimeout(t1); t1 = setTimeout(dibuja, 90); clearTimeout(t2); t2 = setTimeout(muestras, 700); };
f.addEventListener('input', e => { if (e.target.id === 'texto') textoLibre = true; tope('buenas', 3); tope('mejoras', 2); pronto(); }); f.addEventListener('submit', e => e.preventDefault());
$('#texto-auto').addEventListener('click', () => { textoLibre = false; dibuja(); });
addEventListener('resize', pronto);

/* Miniaturas del pack con el nombre puesto */
let visto = false; const abierto = () => lee('-pack') === '1';
function muestras() {
  if (!visto) return; const d = datos();
  $$('.hojas canvas').forEach(c => { const p = PACK.find(x => x.id === c.dataset.p), e = c.clientWidth * Math.min(2, devicePixelRatio || 1) / p.m[0]; pinta(p, d, e, c);
    if (!abierto()) { const g = c.getContext('2d'); g.save(); g.setTransform(1, 0, 0, 1, c.width / 2, c.height / 2); g.rotate(-.5); g.font = `700 ${c.width * .17}px Rosario`; g.textAlign = 'center'; g.fillStyle = 'rgba(20,35,107,.2)'; g.fillText('MUESTRA', 0, c.width * .06); g.restore(); } });
}
new IntersectionObserver((e, o) => { if (e.some(x => x.isIntersecting)) { visto = true; o.disconnect(); muestras(); } }, { rootMargin: '400px' }).observe($('.hojas'));

const mm = m => m.map(x => x / 10), limpio = t => t.replace(/[\\/:*?"<>|]+/g, '').trim();
const espera = () => new Promise(r => setTimeout(r, 30));
async function pdfDe(paginas, titulo) { const P = []; for (const p of paginas) { P.push({ lienzo: pinta(p, datos(), .8), mm: mm(p.m) }); await espera(); } return hazPDF(P, titulo); }
function baja(blob, nombre) { const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = nombre; document.body.append(a); a.click(); a.textContent = 'Si no se ha descargado, toca aquí.'; setTimeout(() => URL.revokeObjectURL(a.href), 600000); return a; }
const nombreCarta = () => { const d = datos(); return limpio(`Carta ${d.rey === 'todos' ? 'de los Reyes Magos' : 'del Rey ' + REYES[d.rey].nombre}${d.nombre.trim() ? ' para ' + d.nombre.trim() : ''}`); };
const tarea = (botones, aviso, fn) => async () => { botones.forEach(b => { b.disabled = true; }); aviso.textContent = 'Sellando la carta…'; await espera(); try { const r = await fn(); aviso.replaceChildren(...[r || ''].flat()); } catch (e) { aviso.textContent = e.name === 'AbortError' ? '' : 'No se ha podido crear el PDF. Prueba con otro navegador, como Chrome o Safari.'; } botones.forEach(b => { b.disabled = false; }); };

const bajar = $$('.bajar'), av = $('#aviso');
bajar.forEach(b => b.addEventListener('click', tarea(bajar, av, async () => { if (!datos().nombre.trim()) { f.elements.nombre.focus(); return 'Falta el nombre: escríbelo y descarga la carta.'; } const a = baja(await pdfDe([PACK[0]], nombreCarta()), nombreCarta() + '.pdf'); return ['Carta descargada. Imprímela en A4, al 100 %. ', a]; })));
const comp = $('#compartir'); try { comp.hidden = !(navigator.canShare && navigator.canShare({ files: [new File(['a'], 'a.pdf', { type: 'application/pdf' })] })); } catch { comp.hidden = true; }
comp.addEventListener('click', tarea([comp], av, async () => { const F = new File([await pdfDe([PACK[0]], nombreCarta())], nombreCarta() + '.pdf', { type: 'application/pdf' }); await navigator.share({ files: [F] }); return 'Carta enviada.'; }));

/* Pack */
$$('.precio').forEach(e => { e.textContent = PRECIO; }); const compra = $('#comprar'); if (TIENDA) compra.href = TIENDA; else { compra.removeAttribute('href'); compra.textContent = 'Muy pronto'; compra.setAttribute('aria-disabled', 'true'); }
$('.lugares').innerHTML = PISTAS_DEFECTO.map((k, i) => `<label>${i === 6 ? 'Tesoro final' : 'Pista ' + (i + 2)}<select>${PISTAS.map(p => `<option value="${p[0]}"${p[0] === k ? ' selected' : ''}>${p[1]}</option>`).join('')}</select></label>`).join('');
$('#tuyo').addEventListener('input', () => { clearTimeout(t2); t2 = setTimeout(() => { muestras(); dibuja(); }, 300); });
const pinta2 = () => { $('#canjear').hidden = abierto(); $('#tuyo').hidden = !abierto(); $('.compra').hidden = abierto(); };
async function canjea(c) { const h = [...new Uint8Array(await crypto.subtle.digest('SHA-256', new TextEncoder().encode(c.trim().toUpperCase())))].map(x => x.toString(16).padStart(2, '0')).join(''); if (!HUELLA || h !== HUELLA) return false; guarda('-pack', '1'); guarda('-codigo', c.trim().toUpperCase()); pinta2(); muestras(); dibuja(); return true; }
$('#canjear form').addEventListener('submit', async e => { e.preventDefault(); $('#aviso-codigo').textContent = await canjea($('#codigo').value) ? '' : 'Ese código no es correcto. Cópialo tal cual viene en el PDF de tu compra.'; });
const bp = $('#bajar-pack'); bp.addEventListener('click', tarea([bp], $('#aviso-pack'), async () => { if (!datos().nombre.trim()) { f.elements.nombre.focus(); return 'Falta el nombre: escríbelo arriba y vuelve a descargar.'; } const a = baja(await pdfDe(PACK, 'Pack Noche de Reyes'), limpio('Pack Noche de Reyes para ' + datos().nombre.trim()) + '.pdf'); return ['Pack descargado: 10 páginas en A4. ', a]; }));
const cod = new URLSearchParams(location.search).get('codigo'); if (cod) canjea(cod).then(ok => { if (ok) { history.replaceState(null, '', location.pathname + '#pack'); $('#pack').scrollIntoView(); } });

pinta2(); cargarFuentes().finally(() => { dibuja(); if (visto) muestras(); });
