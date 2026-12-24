import { TIENDA, PRECIO, HUELLA } from './config.js';
const $ = s => document.querySelector(s), W = 720, H = 1280, K = 4 / 3, CLAVE = 'correo-real';
const guarda = (k, d) => { try { localStorage.setItem(CLAVE + k, d); } catch { /* modo privado */ } };
const lee = k => { try { return localStorage.getItem(CLAVE + k); } catch { return null; } };
const url = r => new URL(r, import.meta.url).href;
const c = $('#cine'), x = c.getContext('2d'), v = $('#fuente'), tapa = $('#tapa'), ver = $('#ver'), aviso = $('#aviso-video');
const FIN_GRATIS = 22.5;

/* ---------- lo que escribe el padre o la madre ---------- */
const nombre = () => $('#nombre').value.trim().replace(/\s+/g, ' ') || 'Lucía';
const logros = () => [1, 2, 3].map(i => $('#logro' + i)).map(e => e.value.trim() || e.placeholder);

/* ---------- dibujo sobre los planos fijos (zoom igual que en serie/inserta.sh) ---------- */
const paso = (t, a, d) => { const u = Math.min(1, Math.max(0, (t - a) / d)); return u * u * (3 - 2 * u); };
function cabe(txt, fam, max, ancho, peso = 400) { let n = max; for (; n > 14; n -= 2) { x.font = `${peso} ${n}px ${fam}`; if (x.measureText(txt).width <= ancho) break; } return n; }
function lineas(txt, ancho) { const L = ['']; for (const p of txt.split(' ')) { const s = (L.at(-1) + ' ' + p).trim(); if (x.measureText(s).width <= ancho || !L.at(-1)) L[L.length - 1] = s; else L.push(p); } return L; }
function estrella(a, b, r) { x.beginPath(); for (let i = 0; i < 10; i++) { const g = i * Math.PI / 5 - Math.PI / 2, q = i % 2 ? r * .45 : r; x.lineTo(a + Math.cos(g) * q, b + Math.sin(g) * q); } x.closePath(); x.fill(); }

function sobre(t) {
  const p = paso(t, .45, 1.5), luz = p * (1 - paso(t, 1.7, 1.6));
  if (!p) return;
  x.translate(266 * K, 495 * K); x.rotate(-.0815); x.textAlign = 'center';
  if (luz) { const g = x.createRadialGradient(0, 0, 10, 0, 0, 200); g.addColorStop(0, `rgba(255,205,90,${luz * .55})`); g.addColorStop(1, 'rgba(255,205,90,0)'); x.fillStyle = g; x.fillRect(-200, -150, 400, 300); }
  x.beginPath(); x.rect(-150 * K, -112 * K, 300 * K * p, 224 * K); x.clip();
  x.globalCompositeOperation = 'multiply';
  x.fillStyle = '#35549f'; cabe('Para los Reyes Magos', '"Playwrite ES"', 34, 250 * K); x.fillText('Para los Reyes Magos', 0, -42 * K);
  const de = 'De ' + nombre(); x.fillStyle = '#b8322a'; cabe(de, '"Playwrite ES"', 82, 250 * K); x.fillText(de, 0, 40 * K);
}

function libro(t) {
  const X = 270 * K, tinta = (p, y, alto, f) => { if (!p) return; x.save(); x.beginPath(); x.rect(96 * K, y - alto, 348 * K * p, alto * 1.6); x.clip(); f(); x.restore(); };
  x.textAlign = 'center'; x.globalCompositeOperation = 'multiply';
  tinta(paso(t, .5, 1.3), 345 * K, 110, () => { x.fillStyle = '#7a2a16'; cabe(nombre(), '"Grenze Gotisch"', 116, 296 * K, 600); x.fillText(nombre(), X, 340 * K); });
  tinta(paso(t, 1.6, .7), 384 * K, 40, () => { x.fillStyle = '#7d5a22'; x.font = '400 32px Almendra'; x.fillText('Este año…', X, 382 * K); });
  logros().forEach((l, i) => {
    x.font = '400 38px Almendra'; const L = lineas(l, 268 * K).slice(0, 2), y0 = (L.length > 1 ? 436 : 448) * K + i * 72 * K;
    L.forEach((s, j) => tinta(paso(t, 2.5 + i * 2.2 + j * .8, 1), y0 + j * 40, 40, () => {
      const m = x.measureText(L[0]).width; if (!j) { x.fillStyle = '#b07d1f'; estrella(X - m / 2 - 24, y0 - 11, 12); }
      x.fillStyle = '#4b2d12'; x.fillText(s, X, y0 + j * 40);
    }));
  });
  const u = paso(t, 9.2, .2);
  if (u) {
    x.globalCompositeOperation = 'source-over'; x.globalAlpha = u; x.translate(X, 676 * K); x.rotate(-.12); x.scale(1.7 - .7 * u, 1.7 - .7 * u);
    x.beginPath(); for (let i = 0; i < 48; i++) { const a = i / 48 * 2 * Math.PI, r = 50 + Math.sin(i * 2.7) * 2 + Math.sin(i * 1.3) * 2; x.lineTo(Math.cos(a) * r * 1.95, Math.sin(a) * r * .92); }
    x.closePath(); x.fillStyle = '#9d1c2c'; x.shadowColor = 'rgba(40,10,0,.5)'; x.shadowBlur = 14; x.shadowOffsetY = 5; x.fill(); x.shadowColor = 'transparent';
    x.strokeStyle = 'rgba(255,220,190,.45)'; x.lineWidth = 2.5; x.beginPath(); x.ellipse(0, 0, 84, 37, 0, 0, 7); x.stroke();
    x.fillStyle = '#ffe9c9'; x.font = '600 44px "Grenze Gotisch"'; x.fillText('¡Muy bien!', 0, 14);
  }
}

let cielos = { de: null, p: [], f: '' };
function puntos() {
  const n = nombre(); if (cielos.de === n) return cielos.p;
  const o = document.createElement('canvas'), alto = 300, p = []; o.width = W; o.height = alto;
  const y = o.getContext('2d', { willReadFrequently: true }), tam = cabe(n, '"Grenze Gotisch"', 210, 590, 600), f = `600 ${tam}px "Grenze Gotisch"`;
  y.font = f; y.textAlign = 'center'; y.lineWidth = 3; y.strokeText(n, W / 2, 205);
  const d = y.getImageData(0, 0, W, alto).data; let s = 7; const azar = () => (s = s * 16807 % 2147483647) / 2147483647;
  for (let i = 0; i < 70000 && p.length < 560; i++) { const a = azar() * W | 0, b = azar() * alto | 0; if (d[(b * W + a) * 4 + 3] > 120 && !p.some(q => (q[0] - a) ** 2 + (q[1] - b) ** 2 < 46)) p.push([a, b, azar() * 1.7, .9 + azar() ** 3 * 2.7, azar() * 6.3]); }
  cielos = { de: n, p, f }; return p;
}
function cielo(t) {
  const P = puntos(), y0 = 318, g = paso(t, 1.2, 2) * .2; x.textAlign = 'center'; x.globalCompositeOperation = 'lighter';
  if (g) { x.save(); x.globalAlpha = g; x.fillStyle = '#ffdf8a'; x.shadowColor = '#ffcf5a'; x.shadowBlur = 36; x.font = cielos.f; x.fillText(nombre(), W / 2, y0 + 205); x.restore(); }
  for (const [a, b, r, s, fase] of P) {
    const k = paso(t, .6 + r, .5); if (!k) continue;
    const br = .68 + .32 * Math.sin(t * 3.1 + fase), R = s * (.8 + .5 * br) * (1 + 1.2 * (1 - k)); x.globalAlpha = k * br; x.fillStyle = s > 2.4 ? '#fff' : '#ffe9b0';
    x.beginPath(); x.arc(a, y0 + b, R, 0, 7); x.fill();
    if (s > 2.2) { x.globalAlpha *= .5; x.fillRect(a - R * 4, y0 + b - .6, R * 8, 1.2); x.fillRect(a - .6, y0 + b - R * 4, 1.2, R * 8); }
  }
  x.globalCompositeOperation = 'source-over'; x.globalAlpha = paso(t, 3.2, 1.2); x.fillStyle = '#fff3d6'; x.font = '400 42px Almendra'; x.fillText('Nos vemos la noche del cinco', W / 2, y0 + 300);
}

const PLANOS = [{ a: 8.5833, b: 13, z: [1, 1.18, .4926, .516], pinta: sobre }, { a: 22.6667, b: 33.6667, z: [1, 1.06, .52, .5], pinta: libro }, { a: 52.2917, b: 59.7917, z: [1.08, 1, .5, .35], pinta: cielo }];
function encima(r, u) { const [z0, z1, cx, cy] = r.z, z = z0 + (z1 - z0) * u / (r.b - r.a); x.save(); x.translate(cx * W, cy * H); x.scale(z, z); x.translate(-cx * W, -cy * H); r.pinta(u); x.restore(); }
function cuadro(t) { if (v.readyState < 2) return; x.drawImage(v, 0, 0, W, H); const r = PLANOS.find(p => t >= p.a - .001 && t < p.b - .03); if (r) encima(r, t - r.a); }

/* ---------- portada: su nombre aparece en el sobre mientras se escribe ---------- */
const foto = new Image(); let empezado = false;
function portada() { if (empezado || !foto.complete || !foto.naturalWidth) return; x.drawImage(foto, 0, 0, W, H); encima(PLANOS[0], 4.3); }
foto.onload = portada; foto.src = url('img/video-sobre.jpg');
function nombra() { document.querySelectorAll('.su').forEach(e => { e.textContent = nombre(); }); guarda('-video', JSON.stringify([$('#nombre').value, ...[1, 2, 3].map(i => $('#logro' + i).value)])); portada(); if (empezado && v.paused) cuadro(v.currentTime); }

/* ---------- reproducción ---------- */
let audio = null, completo = '', abierto = false, grabadora = null, vivo = false;
function bucle() {
  if (vivo) return; vivo = true;
  if ('requestVideoFrameCallback' in v) v.requestVideoFrameCallback((n, m) => { vivo = false; cuadro(m.mediaTime); vigila(m.mediaTime); bucle(); });
  else requestAnimationFrame(() => { vivo = false; cuadro(v.currentTime); vigila(v.currentTime); if (!v.paused && !v.ended) bucle(); });
}
function vigila(t) { if (!abierto && t >= FIN_GRATIS) { v.pause(); muestra('compra'); } if (grabadora) aviso.textContent = `Guardando el vídeo: ${Math.min(60, Math.round(t))} de 60 segundos. No cierres ni cambies de pestaña.`; }
function muestra(que) { tapa.hidden = !que; for (const e of tapa.children) e.hidden = e.dataset.t !== que; ver.hidden = que !== '' || !v.paused; }
function suena() { if (!audio) { const A = window.AudioContext || window.webkitAudioContext, ac = new A(), s = ac.createMediaElementSource(v); s.connect(ac.destination); audio = { ac, s }; } audio.ac.resume(); }
async function reproduce(desde) { // play() va sin esperas delante: en iPhone tiene que salir del propio toque
  suena(); empezado = true; c.parentElement.classList.add('grande'); const r = c.getBoundingClientRect(); if (r.top < 0 || r.bottom > innerHeight) c.scrollIntoView({ block: 'center' }); const u = abierto && completo ? completo : url('video/previa.mp4');
  if (v.src !== u) { v.src = u; v.load(); } else if (desde !== undefined) v.currentTime = desde;
  muestra(''); bucle(); await v.play(); ver.hidden = true;
}
const intenta = p => p.catch(e => { if (e.name !== 'AbortError') aviso.textContent = 'No se ha podido cargar el vídeo. Comprueba la conexión y vuelve a pulsar.'; ver.hidden = false; });
$('#nombre').addEventListener('focus', () => { if (!v.src) { v.preload = 'auto'; v.src = url('video/previa.mp4'); } }, { once: true });
ver.onclick = () => intenta(reproduce(v.ended || !empezado ? 0 : undefined));
$('#datos').onsubmit = e => { e.preventDefault(); if (grabadora) return; c.scrollIntoView({ block: 'center', behavior: 'smooth' }); intenta(reproduce(0)); };
c.onclick = () => { if (grabadora || !empezado || !tapa.hidden) return; if (v.paused) intenta(reproduce()); else { v.pause(); ver.hidden = false; } };
v.onended = () => { if (!grabadora) muestra(abierto ? 'final' : 'compra'); };
document.querySelectorAll('[data-otra]').forEach(b => { b.onclick = () => intenta(reproduce(0)); });

/* ---------- compra y código ---------- */
document.querySelectorAll('.precio').forEach(e => { e.textContent = PRECIO; });
document.querySelectorAll('.comprar').forEach(e => { if (TIENDA) e.href = TIENDA; else { e.removeAttribute('href'); e.textContent = 'Muy pronto a la venta'; e.setAttribute('aria-disabled', 'true'); } });
const texto = s => new TextEncoder().encode(s);
async function abre(cod) {
  cod = cod.trim().toUpperCase();
  const h = [...new Uint8Array(await crypto.subtle.digest('SHA-256', texto(cod)))].map(n => n.toString(16).padStart(2, '0')).join('');
  if (h !== HUELLA) return false;
  const r = await fetch(url('video/completo.bin')); if (!r.ok) throw new Error('No se ha podido descargar el vídeo entero. Vuelve a intentarlo en un momento.');
  const b = await r.arrayBuffer(), k0 = await crypto.subtle.importKey('raw', texto(cod), 'PBKDF2', false, ['deriveKey']);
  const k = await crypto.subtle.deriveKey({ name: 'PBKDF2', hash: 'SHA-256', salt: b.slice(0, 16), iterations: 150000 }, k0, { name: 'AES-GCM', length: 256 }, false, ['decrypt']);
  completo = URL.createObjectURL(new Blob([await crypto.subtle.decrypt({ name: 'AES-GCM', iv: b.slice(16, 28) }, k, b.slice(28))], { type: 'video/mp4' }));
  abierto = true; guarda('-pack', '1'); guarda('-codigo', cod); $('#canjear').hidden = true; $('#guardar').hidden = false; document.querySelectorAll('.oferta').forEach(e => { e.hidden = true; }); return true;
}
$('#canjear form').onsubmit = async e => {
  e.preventDefault(); const a = $('#aviso-codigo'), cod = $('#codigo').value; a.textContent = 'Abriendo el vídeo…';
  try { a.textContent = await abre(cod) ? '' : 'Ese código no es correcto. Cópialo tal cual aparece en el PDF de tu compra.'; if (abierto) { muestra(''); ver.hidden = false; empezado = false; portada(); aviso.textContent = 'Vídeo abierto. Pulsa para verlo entero.'; } } catch (err) { a.textContent = err.message; }
};

/* ---------- guardar como archivo ---------- */
$('#guardar').onclick = async () => {
  const b = $('#guardar'), tipo = window.MediaRecorder && ['video/mp4;codecs=avc1.42E01F,mp4a.40.2', 'video/mp4', 'video/webm;codecs=vp9,opus', 'video/webm'].find(t => MediaRecorder.isTypeSupported(t));
  if (!tipo || !c.captureStream) { aviso.textContent = 'Este navegador no puede guardar vídeos. Abre la página en Chrome o en Safari.'; return; }
  b.disabled = true; let pantalla = null;
  try {
    pantalla = await navigator.wakeLock?.request('screen').catch(() => null); suena(); v.pause(); await reproduce(0); v.pause(); v.currentTime = 0; await new Promise(ok => v.addEventListener('seeked', ok, { once: true })); cuadro(0);
    const s = c.captureStream(30), d = audio.ac.createMediaStreamDestination(), T = []; audio.s.connect(d); d.stream.getAudioTracks().forEach(p => s.addTrack(p));
    grabadora = new MediaRecorder(s, { mimeType: tipo, videoBitsPerSecond: 22e5, audioBitsPerSecond: 160000 }); grabadora.ondataavailable = e => { if (e.data.size) T.push(e.data); };
    const parado = new Promise(ok => { grabadora.onstop = ok; }), acaba = new Promise(ok => v.addEventListener('ended', ok, { once: true }));
    grabadora.start(1000); bucle(); await v.play(); await acaba; await new Promise(ok => setTimeout(ok, 250)); grabadora.stop(); await parado; audio.s.disconnect(d);
    const mime = tipo.split(';')[0], f = new File(T, `video-reyes-magos-${nombre().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]+/gi, '-').toLowerCase()}.${mime.endsWith('mp4') ? 'mp4' : 'webm'}`, { type: mime });
    const a = $('#bajar'); a.href = URL.createObjectURL(f); a.download = f.name; a.hidden = false; a.click();
    const m = $('#mandar'); m.hidden = !navigator.canShare?.({ files: [f] }); m.onclick = () => navigator.share({ files: [f] }).catch(() => {});
    aviso.textContent = 'Listo. Está en tus descargas.' + (m.hidden ? '' : ' Para mandarlo por WhatsApp o guardarlo en Fotos, pulsa «Compartir».');
  } catch (e) { aviso.textContent = 'No se ha podido guardar el vídeo. ' + e.message; } finally { grabadora = null; pantalla?.release?.(); b.disabled = false; muestra('final'); }
};
document.addEventListener('visibilitychange', () => { if (!grabadora || grabadora.state === 'inactive') return; if (document.hidden) { v.pause(); grabadora.pause(); } else { grabadora.resume(); bucle(); v.play(); } });

/* ---------- arranque ---------- */
try { const d = JSON.parse(lee('-video') || 'null'); if (d) { $('#nombre').value = d[0]; [1, 2, 3].forEach(i => { $('#logro' + i).value = d[i] || ''; }); } } catch { /* datos de otra versión */ }
$('#datos').oninput = nombra; nombra(); muestra('');
Promise.all(['400 40px "Playwrite ES"', '600 40px "Grenze Gotisch"', '400 40px Almendra'].map(f => document.fonts.load(f, 'Lucía ñ¡!…'))).then(() => { cielos.de = null; portada(); });
const mio = lee('-codigo'); if (mio) abre(mio).then(ok => { if (ok) aviso.textContent = 'Tu vídeo ya está abierto entero.'; }).catch(() => {});
