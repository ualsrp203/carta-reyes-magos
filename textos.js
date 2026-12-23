/* Textos de las cartas. d = datos del formulario.
   trato: 'nina' | 'nino' | 'varios' | 'varias'   edad: 'a' (2-4) | 'b' (5-7) | 'c' (8-11)
   Cada par [singular, plural] se resuelve con s(). */

export const REYES = {
  melchor:  { nombre: 'Melchor',  tinta: '#1C3796', lacre: '#A3182B', oro: '#D79A1E', regalo: 'oro' },
  gaspar:   { nombre: 'Gaspar',   tinta: '#14603C', lacre: '#1C6B45', oro: '#D79A1E', regalo: 'incienso' },
  baltasar: { nombre: 'Baltasar', tinta: '#6E1B63', lacre: '#6E1B63', oro: '#D79A1E', regalo: 'mirra' },
  todos:    { nombre: 'Melchor, Gaspar y Baltasar', tinta: '#1C3796', lacre: '#A3182B', oro: '#D79A1E' }
};

export const BUENAS = [
  ['casa',     'Ayuda en casa',             'que ayudas en casa sin que haya que repetírtelo (casi nunca)', 'que ayudáis en casa sin que haya que repetíroslo (casi nunca)'],
  ['cole',     'Se esfuerza en el cole',    'que te esfuerzas en el cole (también los días en que cuesta)', 'que os esforzáis en el cole (también los días en que cuesta)'],
  ['comparte', 'Comparte sus cosas',        'que compartes tus cosas (y eso no lo hace cualquiera)', 'que compartís vuestras cosas (y eso no lo hace cualquiera)'],
  ['hermanos', 'Cuida de sus hermanos',     'que cuidas de tus hermanos mejor que nuestros pajes de los camellos', 'que os cuidáis entre vosotros mejor que nuestros pajes a los camellos'],
  ['valiente', 'Ha sido valiente',          'que has sido valiente cuando algo te daba miedo', 'que habéis sido valientes cuando algo os daba miedo'],
  ['come',     'Prueba comidas nuevas',     'que pruebas comidas nuevas (Gaspar todavía no se atreve con las lentejas)', 'que probáis comidas nuevas (Gaspar todavía no se atreve con las lentejas)'],
  ['duerme',   'Duerme en su cama',         'que ya duermes en tu cama toda la noche', 'que ya dormís en vuestra cama toda la noche'],
  ['chupete',  'Ha dejado el chupete',      'que has dejado el chupete, con lo difícil que es', 'que habéis dejado el chupete, con lo difícil que es'],
  ['abrazos',  'Da mucho cariño',           'que das unos abrazos que se notan hasta en Oriente', 'que dais unos abrazos que se notan hasta en Oriente'],
  ['animales', 'Trata bien a los animales', 'que tratas bien a los animales (los camellos quieren conocerte)', 'que tratáis bien a los animales (los camellos quieren conoceros)'],
  ['lee',      'Le gusta leer',             'que te gusta leer (quien lee viaja más lejos que nosotros)', 'que os gusta leer (quien lee viaja más lejos que nosotros)'],
  ['amigos',   'Es buen compañero',         'que tratas bien a tus amigos y no dejas a nadie fuera del juego', 'que tratáis bien a vuestros amigos y no dejáis a nadie fuera del juego']
];

export const MEJORAS = [
  ['recoger',  'Recoger los juguetes',      'recoger los juguetes al terminar (el año pasado el camello pisó una pieza y aún se acuerda)', 'recoger los juguetes al terminar (el año pasado el camello pisó una pieza y aún se acuerda)'],
  ['dormir',   'Irse a la cama a su hora',  'irte a la cama cuando toca', 'iros a la cama cuando toca'],
  ['pantalla', 'Menos pantallas',           'dejar un rato la pantalla y salir a jugar', 'dejar un rato la pantalla y salir a jugar'],
  ['verdura',  'Comer verdura',             'darle una oportunidad a la verdura', 'darle una oportunidad a la verdura'],
  ['pelear',   'Discutir menos en casa',    'discutir menos con tus hermanos', 'discutir menos entre vosotros'],
  ['dientes',  'Lavarse los dientes',       'lavarte los dientes sin que te lo recuerden', 'lavaros los dientes sin que os lo recuerden'],
  ['caso',     'Hacer caso a la primera',   'hacer caso a la primera (a la tercera también vale, pero cansa más)', 'hacer caso a la primera (a la tercera también vale, pero cansa más)'],
  ['deberes',  'Hacer los deberes',         'hacer los deberes antes de que se haga tarde', 'hacer los deberes antes de que se haga tarde'],
  ['gritar',   'Pedir las cosas sin gritar','pedir las cosas sin gritar, que te oímos igual', 'pedir las cosas sin gritar, que os oímos igual']
];

const APERTURA = {
  melchor: {
    a: ['Soy Melchor, el de la barba blanca. Te escribo subido en mi camello y, como se mueve mucho, la letra me sale un poco torcida.',
        'Soy Melchor, el de la barba blanca. Os escribo subido en mi camello y, como se mueve mucho, la letra me sale un poco torcida.'],
    b: ['Soy Melchor, el de la barba blanca. Llevamos muchas noches siguiendo la estrella y hoy, mientras los camellos beben, he pedido papel y tinta para escribirte a ti.',
        'Soy Melchor, el de la barba blanca. Llevamos muchas noches siguiendo la estrella y hoy, mientras los camellos beben, he pedido papel y tinta para escribiros a vosotros.'],
    c: ['Soy Melchor, el más viejo de los tres, y a mi edad uno solo escribe las cartas que de verdad le importan. Esta es una de ellas. Te escribo a la luz de un farol, con los dedos helados y la estrella justo encima.',
        'Soy Melchor, el más viejo de los tres, y a mi edad uno solo escribe las cartas que de verdad le importan. Esta es una de ellas. Os escribo a la luz de un farol, con los dedos helados y la estrella justo encima.']
  },
  gaspar: {
    a: ['¡Hola, hola! Soy Gaspar. Mi camella se llama Canela y ronca muchísimo. Como no me deja dormir, te escribo una carta.',
        '¡Hola, hola! Soy Gaspar. Mi camella se llama Canela y ronca muchísimo. Como no me deja dormir, os escribo una carta.'],
    b: ['¡Por fin un rato para escribirte! Soy Gaspar. Mi camella, Canela, acaba de estornudar encima del mapa y ahora no sabemos si vamos hacia tu casa o hacia la luna. No te preocupes: Baltasar se sabe el camino de memoria.',
        '¡Por fin un rato para escribiros! Soy Gaspar. Mi camella, Canela, acaba de estornudar encima del mapa y ahora no sabemos si vamos hacia vuestra casa o hacia la luna. No os preocupéis: Baltasar se sabe el camino de memoria.'],
    c: ['Soy Gaspar, y te aviso de que soy el que peor guarda los secretos de los tres. Melchor me ha pedido que esta carta sea seria. Lo he intentado dos veces y las dos se ha reído la camella, así que te la escribo a mi manera.',
        'Soy Gaspar, y os aviso de que soy el que peor guarda los secretos de los tres. Melchor me ha pedido que esta carta sea seria. Lo he intentado dos veces y las dos se ha reído la camella, así que os la escribo a mi manera.']
  },
  baltasar: {
    a: ['Soy Baltasar. Esta noche el cielo está lleno de estrellas, y la más grande me ha dicho tu nombre muy bajito.',
        'Soy Baltasar. Esta noche el cielo está lleno de estrellas, y la más grande me ha dicho vuestros nombres muy bajito.'],
    b: ['Soy Baltasar. Cuando viajas de noche por el desierto aprendes a escuchar, porque el viento trae historias de muy lejos. Anoche trajo una que hablaba de ti, y he querido escribirte antes de que se me olvide.',
        'Soy Baltasar. Cuando viajas de noche por el desierto aprendes a escuchar, porque el viento trae historias de muy lejos. Anoche trajo una que hablaba de vosotros, y he querido escribiros antes de que se me olvide.'],
    c: ['Soy Baltasar. De noche, en el desierto, no se oye nada, y por eso se piensa mejor. Llevo un rato pensando en las personas que hacen del mundo un sitio más amable sin que nadie se lo pida, y he acabado pensando en ti.',
        'Soy Baltasar. De noche, en el desierto, no se oye nada, y por eso se piensa mejor. Llevo un rato pensando en las personas que hacen del mundo un sitio más amable sin que nadie se lo pida, y he acabado pensando en vosotros.']
  },
  todos: {
    a: ['Somos Melchor, Gaspar y Baltasar. Vamos en camello, muy despacito, camino de tu casa.',
        'Somos Melchor, Gaspar y Baltasar. Vamos en camello, muy despacito, camino de vuestra casa.'],
    b: ['Somos Melchor, Gaspar y Baltasar, y te escribimos los tres a la vez: uno dicta, otro escribe y otro sujeta el farol. Nos vamos turnando, porque el farol pesa.',
        'Somos Melchor, Gaspar y Baltasar, y os escribimos los tres a la vez: uno dicta, otro escribe y otro sujeta el farol. Nos vamos turnando, porque el farol pesa.'],
    c: ['Te escribimos los tres: Melchor, Gaspar y Baltasar. No es lo normal, casi siempre firma uno solo, pero al leer tu nombre en la lista los tres hemos querido coger la pluma.',
        'Os escribimos los tres: Melchor, Gaspar y Baltasar. No es lo normal, casi siempre firma uno solo, pero al leer vuestros nombres en la lista los tres hemos querido coger la pluma.']
  }
};

const CIERRE = {
  melchor: {
    a: ['Duerme mucho y sueña bonito. Te mando un abrazo grande, con barba y todo.', 'Dormid mucho y soñad bonito. Os mando un abrazo grande, con barba y todo.'],
    b: ['Y recuerda lo que te dice un rey muy viejo: ser bueno no es hacerlo todo bien, es tener ganas de hacerlo mejor mañana.', 'Y recordad lo que os dice un rey muy viejo: ser bueno no es hacerlo todo bien, es tener ganas de hacerlo mejor mañana.'],
    c: ['He conocido a muchos reyes con corona y a muy pocos con buen corazón. Lo segundo es lo difícil, y tú vas por buen camino. No lo pierdas.', 'He conocido a muchos reyes con corona y a muy pocos con buen corazón. Lo segundo es lo difícil, y vosotros vais por buen camino. No lo perdáis.']
  },
  gaspar: {
    a: ['¡A dormir prontito! Canela te manda un lametón y yo un beso de barba, que pica un poco.', '¡A dormir prontito! Canela os manda un lametón y yo un beso de barba, que pica un poco.'],
    b: ['Te dejo, que Canela se está comiendo la otra mitad del papel. Esa noche, ¡a la cama pronto! Si nos pillas trabajando tendremos que pasar de largo, y a mí me daría muchísima pena.', 'Os dejo, que Canela se está comiendo la otra mitad del papel. Esa noche, ¡a la cama pronto! Si nos pilláis trabajando tendremos que pasar de largo, y a mí me daría muchísima pena.'],
    c: ['Ya eres mayor para muchas cosas, pero nadie es mayor para esta noche. Créeme: yo tengo más de dos mil años y me sigo poniendo nervioso.', 'Ya sois mayores para muchas cosas, pero nadie es mayor para esta noche. Creedme: yo tengo más de dos mil años y me sigo poniendo nervioso.']
  },
  baltasar: {
    a: ['Cierra los ojos, que la noche va despacito. Cuando los abras, ya habremos pasado por tu casa.', 'Cerrad los ojos, que la noche va despacito. Cuando los abráis, ya habremos pasado por vuestra casa.'],
    b: ['Esa noche, cuando apagues la luz, escucha un momento en silencio. Si oyes un cascabel muy lejos, ya sabes quién es. Entonces cierra los ojos y déjanos trabajar.', 'Esa noche, cuando apaguéis la luz, escuchad un momento en silencio. Si oís un cascabel muy lejos, ya sabéis quién es. Entonces cerrad los ojos y dejadnos trabajar.'],
    c: ['Con los años se aprende que lo mejor de esta noche no cabe en una caja. Disfrútala, que pasa volando. En camello, ni te cuento.', 'Con los años se aprende que lo mejor de esta noche no cabe en una caja. Disfrutadla, que pasa volando. En camello, ni os cuento.']
  },
  todos: {
    a: ['Te mandamos tres besos, uno por cada Rey.', 'Os mandamos tres besos, uno por cada Rey.'],
    b: ['Te mandamos tres abrazos, uno por cada Rey, y un empujón cariñoso de los camellos.', 'Os mandamos tres abrazos, uno por cada Rey, y un empujón cariñoso de los camellos.'],
    c: ['Sigue así. Hay tres Reyes, que no es poca cosa, orgullosos de ti.', 'Seguid así. Hay tres Reyes, que no es poca cosa, orgullosos de vosotros.']
  }
};

/* La mañana del 6: la carta aparece junto a los regalos */
const APERTURA_6 = {
  melchor: {
    a: ['Soy Melchor, el de la barba blanca. Te escribo desde tu salón, muy bajito, para no despertarte.',
        'Soy Melchor, el de la barba blanca. Os escribo desde vuestro salón, muy bajito, para no despertaros.'],
    b: ['Soy Melchor, el de la barba blanca. Mientras lees esto ya estamos lejos, pero hace un rato estaba sentado en el suelo de tu salón, escribiendo despacio para que la pluma no hiciera ruido.',
        'Soy Melchor, el de la barba blanca. Mientras leéis esto ya estamos lejos, pero hace un rato estaba sentado en el suelo de vuestro salón, escribiendo despacio para que la pluma no hiciera ruido.'],
    c: ['Soy Melchor, el más viejo de los tres. A mi edad, sentarse en el suelo es fácil y levantarse es una aventura, así que he aprovechado que ya estaba abajo, junto a tus zapatos, para escribirte unas líneas.',
        'Soy Melchor, el más viejo de los tres. A mi edad, sentarse en el suelo es fácil y levantarse es una aventura, así que he aprovechado que ya estaba abajo, junto a vuestros zapatos, para escribiros unas líneas.']
  },
  gaspar: {
    a: ['¡Hola, hola! Soy Gaspar. Estoy en tu casa y hablo flojito. Mi camella, Canela, también ha entrado, aunque le dije que no.',
        '¡Hola, hola! Soy Gaspar. Estoy en vuestra casa y hablo flojito. Mi camella, Canela, también ha entrado, aunque le dije que no.'],
    b: ['¡Shhh! Soy Gaspar y te escribo a oscuras, en tu casa, con la camella asomada a la ventana. Se llama Canela y ha prometido no tocar nada. Si falta una galleta, ya sabes a quién preguntar.',
        '¡Shhh! Soy Gaspar y os escribo a oscuras, en vuestra casa, con la camella asomada a la ventana. Se llama Canela y ha prometido no tocar nada. Si falta una galleta, ya sabéis a quién preguntar.'],
    c: ['Soy Gaspar. Melchor me ha dado cinco minutos para escribirte mientras él coloca los regalos y Baltasar vigila el pasillo. Llevo cuatro buscando dónde apoyar el papel sin tropezar con nada, así que iré al grano.',
        'Soy Gaspar. Melchor me ha dado cinco minutos para escribiros mientras él coloca los regalos y Baltasar vigila el pasillo. Llevo cuatro buscando dónde apoyar el papel sin tropezar con nada, así que iré al grano.']
  },
  baltasar: {
    a: ['Soy Baltasar. He entrado de puntillas en tu casa y todo estaba en silencio. Solo se oía a los camellos masticar.',
        'Soy Baltasar. He entrado de puntillas en vuestra casa y todo estaba en silencio. Solo se oía a los camellos masticar.'],
    b: ['Soy Baltasar. Tu casa, de noche, suena muy bien: un reloj, una cañería y alguien que duerme tranquilo. He querido escribirte antes de irnos, con la última luz del farol.',
        'Soy Baltasar. Vuestra casa, de noche, suena muy bien: un reloj, una cañería y gente que duerme tranquila. He querido escribiros antes de irnos, con la última luz del farol.'],
    c: ['Soy Baltasar. Cuando una casa duerme se nota enseguida si dentro la gente se quiere. En la tuya se nota. Por eso me he quedado un momento más, para dejarte esto escrito.',
        'Soy Baltasar. Cuando una casa duerme se nota enseguida si dentro la gente se quiere. En la vuestra se nota. Por eso me he quedado un momento más, para dejaros esto escrito.']
  },
  todos: {
    a: ['Somos Melchor, Gaspar y Baltasar. ¡Hemos estado en tu casa! Hemos andado de puntillas, y los camellos también.',
        'Somos Melchor, Gaspar y Baltasar. ¡Hemos estado en vuestra casa! Hemos andado de puntillas, y los camellos también.'],
    b: ['Somos Melchor, Gaspar y Baltasar. Llevamos toda la noche de casa en casa y en la tuya nos hemos parado un rato más: uno escribe, otro sujeta el farol y otro vigila que no te despiertes.',
        'Somos Melchor, Gaspar y Baltasar. Llevamos toda la noche de casa en casa y en la vuestra nos hemos parado un rato más: uno escribe, otro sujeta el farol y otro vigila que no os despertéis.'],
    c: ['Te escribimos los tres: Melchor, Gaspar y Baltasar. Casi siempre firma uno solo, porque a estas horas hay prisa, pero en tu casa los tres hemos querido coger la pluma.',
        'Os escribimos los tres: Melchor, Gaspar y Baltasar. Casi siempre firma uno solo, porque a estas horas hay prisa, pero en vuestra casa los tres hemos querido coger la pluma.']
  }
};
const CIERRE_6 = { // lo que no aparece aquí usa el cierre normal
  melchor: { a: ['Hoy toca jugar mucho y dar muchos abrazos. Yo te mando uno grande, con barba y todo.', 'Hoy toca jugar mucho y dar muchos abrazos. Yo os mando uno grande, con barba y todo.'] },
  gaspar: {
    a: ['Canela te manda un lametón y yo un beso de barba, que pica un poco. ¡Hasta el año que viene!', 'Canela os manda un lametón y yo un beso de barba, que pica un poco. ¡Hasta el año que viene!'],
    b: ['Te dejo, que Canela ha visto las plantas y les está cogiendo cariño. Juega mucho, comparte un poco y guárdame un trozo de roscón, si es que sobra.', 'Os dejo, que Canela ha visto las plantas y les está cogiendo cariño. Jugad mucho, compartid un poco y guardadme un trozo de roscón, si es que sobra.'],
    c: ['Ya eres mayor para muchas cosas, pero nadie es mayor para esta mañana. Créeme: yo tengo más de dos mil años y me sigo poniendo nervioso.', 'Ya sois mayores para muchas cosas, pero nadie es mayor para esta mañana. Creedme: yo tengo más de dos mil años y me sigo poniendo nervioso.']
  },
  baltasar: {
    a: ['Ya nos vamos, que sale el sol. El año que viene volvemos. Un beso muy grande.', 'Ya nos vamos, que sale el sol. El año que viene volvemos. Un beso muy grande para cada uno.'],
    b: ['Si esta noche te pareció oír un cascabel, no lo soñaste. Y si no oíste nada, mejor: es que hicimos bien nuestro trabajo.', 'Si esta noche os pareció oír un cascabel, no lo soñasteis. Y si no oísteis nada, mejor: es que hicimos bien nuestro trabajo.'],
    c: ['Con los años se aprende que lo mejor de este día no cabe en una caja. Mira bien a quién tienes alrededor esta mañana y verás a qué me refiero.', 'Con los años se aprende que lo mejor de este día no cabe en una caja. Mirad bien a quién tenéis alrededor esta mañana y veréis a qué me refiero.']
  },
  todos: {}
};

const limpia = t => (t || '').replace(/\s+/g, ' ').trim();
const sinPunto = t => limpia(t).replace(/[.;,\s]+$/, '');
const lista = a => a.length < 2 ? (a[0] || '') : a.slice(0, -1).join(', ') + (/^h?i(?!e)/i.test(a[a.length - 1]) ? ' e ' : ' y ') + a[a.length - 1];
const minuscula = t => t ? t[0].toLowerCase() + t.slice(1) : t;

export function plural(d) { return d.trato === 'varios' || d.trato === 'varias'; }
export const nombres = d => { const n = limpia(d.nombre); return n ? (plural(d) ? n.split(/\s*,\s*(?:(?:y|e)\s+)?|\s+(?:y|e)\s+/).filter(Boolean) : [n]) : []; };
export const nombreJunto = d => lista(nombres(d));

export function saludo(d) {
  const n = nombreJunto(d) || (plural(d) ? 'familia' : (d.trato === 'nino' ? 'amigo' : 'amiga'));
  const q = { nina: 'Querida', nino: 'Querido', varios: 'Queridos', varias: 'Queridas' }[d.trato];
  return plural(d) && !nombreJunto(d) ? 'Querida familia:' : `${q} ${n}:`;
}

export function carta(d) {
  const p = plural(d) ? 1 : 0, s = par => par[p], P = [], seis = d.cuando === 'seis';
  P.push(s((seis ? APERTURA_6 : APERTURA)[d.rey][d.edad]));

  const buenas = BUENAS.filter(b => d.buenas.includes(b[0])).map(b => b[2 + p]);
  if (buenas.length) {
    const intro = d.edad === 'a' ? 'Hemos visto ' : 'Desde lo alto del camello se ve todo, y este año hemos visto ';
    P.push(intro + lista(buenas) + '.');
  }
  const det = sinPunto(d.detalle);
  if (det) P.push((d.edad === 'c' ? 'Y hay algo que no se nos olvida: este año ' : 'Y nos han contado una cosa muy importante: este año ') + minuscula(det) + '. ' + s(['¡Qué orgullo!', '¡Qué orgullo!']));

  if (d.rey === 'gaspar') P.forEach((t, i) => { P[i] = t.replace('Gaspar todavía no se atreve con', 'yo todavía no me atrevo con'); });

  const mej = MEJORAS.filter(b => d.mejoras.includes(b[0])).map(b => b[2 + p]);
  if (mej.length) P.push(`Para el año nuevo ${p ? 'os' : 'te'} pedimos ${mej.length > 1 ? 'dos cosas' : 'una cosa'}: ${lista(mej)}. ${d.edad === 'a' ? 'Poquito a poco.' : 'No hace falta que salga perfecto, basta con intentarlo.'}`);

  const ped = sinPunto(d.pedido);
  let reg = ped ? `Leímos ${p ? 'vuestra' : 'tu'} carta con mucha atención, también la parte ${('de ' + minuscula(ped)).replace(/^de el /, 'del ')}. ` : `Leímos ${p ? 'vuestra' : 'tu'} carta con mucha atención. `;
  if (seis) reg += d.limite ? `Este año había muchísimas casas que visitar y los camellos no podían con todo, así que quizá no esté la lista entera. Lo que hemos dejado lo hemos elegido pensando en ${p ? 'vosotros' : 'ti'}.` : `Ahora ${p ? 'os toca a vosotros' : 'te toca a ti'} descubrir lo que hemos dejado.`;
  else if (d.limite) reg += `Este año hay muchísimas casas que visitar y los camellos no pueden con todo, así que quizá no llegue la lista entera. Lo que dejemos lo habremos elegido pensando en ${p ? 'vosotros' : 'ti'}.`;
  else reg += `No ${p ? 'os' : 'te'} decimos nada más, que se estropea la sorpresa.`;
  P.push(reg);

  const ciudad = limpia(d.ciudad), mas = limpia(d.mascota);
  let v = `Llegaremos ${ciudad ? 'a ' + ciudad : 'a ' + (p ? 'vuestra' : 'tu') + ' casa'} la noche del 5 de enero, cuando no quede nadie despierto. ${p ? 'Dejad' : 'Deja'} los zapatos a la vista y un poco de agua para los camellos.`;
  if (mas) v += ` Y ${p ? 'avisad' : 'avisa'} a ${mas} de que, si oye pasos, somos nosotros.`;
  if (seis) { v = `Nos marchamos ${ciudad ? 'de ' + ciudad + ' ' : ''}antes de que amanezca, sin hacer ruido. Gracias por dejar los zapatos a la vista, que así no hay forma de equivocarse de casa, y por el agua de los camellos.`; if (mas) v += ` Y ${p ? 'dadle' : 'dale'} las gracias a ${mas}: nos ha oído y no ha dicho nada.`; }
  P.push(v);

  P.push(s((seis && CIERRE_6[d.rey][d.edad]) || CIERRE[d.rey][d.edad]));
  if (limpia(d.texto)) { P.length = 0; P.push(...d.texto.split(/\n+/).map(limpia).filter(Boolean)); }
  const pd = limpia(d.posdata) || (seis && d.tesoro ? `En el sobre hay una tarjeta con una pista. ${p ? 'Empezad' : 'Empieza'} por ahí.` : '');
  return { saludo: saludo(d), parrafos: P, posdata: pd ? 'P. D.: ' + pd : '', fecha: seis ? (ciudad ? ciudad + ', noche de Reyes de 2027' : 'Noche de Reyes de 2027') : `${ciudad ? 'Camino de ' + ciudad : 'En ruta desde Oriente'}, enero de 2027` };
}

/* Búsqueda del tesoro: [clave, etiqueta para los mayores, pista que LLEVA a ese sitio] */
export const PISTAS = [
  ['nevera',   'En la nevera',                    'Dentro siempre es invierno,\nfuera puede ser verano.\nLa luz se enciende solita\ncuando me coges la mano.'],
  ['zapatos',  'Junto a los zapatos',             'Vamos siempre de dos en dos,\npisamos charcos y arena.\nHoy guardamos un secreto:\ncorre a ver qué nos rodea.'],
  ['lavadora', 'En la lavadora',                  'Doy vueltas y más vueltas\ny nunca me mareo.\nMe das la ropa sucia\ny limpia la devuelvo.'],
  ['almohada', 'Debajo de su almohada',           'Soy blandita y guardo sueños,\ncada noche me saludas.\nLevántame con cuidado:\nescondo lo que tú buscas.'],
  ['sofa',     'Debajo de un cojín del sofá',     'Tengo brazos y no abrazo,\ntengo patas y no ando.\nBusca bien bajo un cojín\nlo que el paje fue dejando.'],
  ['banera',   'En la bañera o la ducha',         'Aquí los patos no vuelan\ny llueve cuando tú quieres.\nHoy puedes entrar con ropa\ny salir con lo que encuentres.'],
  ['libros',   'Entre los libros',                'Somos muchos y callados,\ncon mil mundos por contar.\nBusca entre lomo y lomo\ny no dejes de mirar.'],
  ['tele',     'Detrás de la televisión',         'Por delante cuento historias,\npor detrás no hay qué mirar.\nHoy es al revés que siempre:\nmira detrás, sin tocar.'],
  ['mochila',  'En la mochila del cole',          'Ahora estoy de vacaciones,\npero pronto volveré\nllena de libros y lápices.\nÁbreme y verás por qué.'],
  ['puerta',   'Pegada detrás de una puerta',     'Me abres y me cierras,\nme llamas con los nudillos.\nDetrás de mí, en la madera,\nhay pegado un papelillo.'],
  ['mesa',     'Pegada debajo de la mesa',        'Tengo cuatro patas fuertes\ny jamás salgo a correr.\nAgáchate y mira arriba\ndonde te sientas a comer.'],
  ['abrigo',   'En el bolsillo de su abrigo',     'Te doy calor en invierno\ny cuelgo sin protestar.\nMete la mano en mi bolsillo:\nalgo vas a encontrar.']
];
export const PISTAS_DEFECTO = ['nevera', 'lavadora', 'libros', 'sofa', 'abrigo', 'almohada', 'zapatos'];
