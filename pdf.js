/* PDF mínimo: una imagen JPEG por página, sin librerías. */
const aBytes = s => new TextEncoder().encode(s);
export async function hazPDF(paginas, titulo) { // [{lienzo, mm:[ancho,alto], enlace?:{mm:[x,y,ancho,alto], url}}]
  const trozos = [], pos = []; let n = 0;
  const pon = b => { const u = typeof b === 'string' ? aBytes(b) : b; trozos.push(u); n += u.length; };
  const obj = (i, f) => { pos[i] = n; pon(`${i} 0 obj\n`); f(); pon('\nendobj\n'); };
  pon('%PDF-1.4\n%\u00e2\u00e3\u00cf\u00d3\n');
  const P = paginas.length, id = i => 4 + i * 3;
  obj(1, () => pon('<</Type/Catalog/Pages 2 0 R>>'));
  obj(2, () => pon(`<</Type/Pages/Count ${P}/Kids[${paginas.map((_, i) => id(i) + ' 0 R').join(' ')}]>>`));
  const hex = '<FEFF' + [...titulo].map(ch => ch.charCodeAt(0).toString(16).padStart(4, '0')).join('') + '>';
  obj(3, () => pon(`<</Title${hex}/Producer(Correo Real)>>`));
  for (let i = 0; i < P; i++) {
    const { lienzo, mm, enlace: e } = paginas[i], q = v => (v * 72 / 25.4).toFixed(2), nota = e ? `/Annots[<</Type/Annot/Subtype/Link/Border[0 0 0]/Rect[${q(e.mm[0])} ${q(mm[1] - e.mm[1] - e.mm[3])} ${q(e.mm[0] + e.mm[2])} ${q(mm[1] - e.mm[1])}]/A<</S/URI/URI(${e.url})>>>>]` : '', W = (mm[0] * 72 / 25.4).toFixed(2), H = (mm[1] * 72 / 25.4).toFixed(2);
    const blob = await new Promise(r => lienzo.toBlob(r, 'image/jpeg', .9)), jpg = new Uint8Array(await blob.arrayBuffer()), cont = `q ${W} 0 0 ${H} 0 0 cm /I Do Q`;
    obj(id(i), () => pon(`<</Type/Page/Parent 2 0 R/MediaBox[0 0 ${W} ${H}]/Contents ${id(i) + 1} 0 R/Resources<</XObject<</I ${id(i) + 2} 0 R>>>>${nota}>>`));
    obj(id(i) + 1, () => pon(`<</Length ${cont.length}>>stream\n${cont}\nendstream`));
    obj(id(i) + 2, () => { pon(`<</Type/XObject/Subtype/Image/Width ${lienzo.width}/Height ${lienzo.height}/ColorSpace/DeviceRGB/BitsPerComponent 8/Filter/DCTDecode/Length ${jpg.length}>>stream\n`); pon(jpg); pon('\nendstream'); });
  }
  const x = n, t = 4 + P * 3; pon(`xref\n0 ${t}\n0000000000 65535 f \n`); for (let i = 1; i < t; i++) pon(String(pos[i]).padStart(10, '0') + ' 00000 n \n');
  pon(`trailer<</Size ${t}/Root 1 0 R/Info 3 0 R>>\nstartxref\n${x}\n%%EOF`);
  return new Blob(trozos, { type: 'application/pdf' });
}
