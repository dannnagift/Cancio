const HISTORIA = {
  escenas: {
    balcon: {
      titulo: 'El balcón', bg: 'bg-balcon', decision: 'd1', siguiente: 'malecon',
      intro: 'Tu balcón, 9:40 p. m. El calor no baja y la casa aún huele al perfume de Luna.',
      clave: 'telefono', necesarios: 2, boton: 'Responder el mensaje',
      objetos: [
        { id: 'telefono', icono: '📱', etiqueta: 'Tu celular', x: 70, y: 52,
          texto: 'Dos mensajes. El de Luna: “Estoy en el malecón con las chicas. Si quieres, ven.” Sin cariño, sin emojis. El segundo es de Mía, tu ex: “Qué falta me haces. ¿Hablamos?”' },
        { id: 'foto', icono: '🖼️', etiqueta: 'Foto en Luquillo', x: 24, y: 38,
          texto: 'Luna riéndose con el pelo mojado, el primer día de playa. Ese día prometiste cuidarla. Nadie te obligó.' },
        { id: 'caja', icono: '🎁', etiqueta: 'Caja escondida', x: 45, y: 72, requiere: 'foto',
          texto: 'Detrás del marco, unos aretes de concha que compraste hace un mes. Siempre esperaste un “momento perfecto” que nunca llegó.' }
      ]
    },
    malecon: {
      titulo: 'El malecón', bg: 'bg-malecon', decision: 'd2', siguiente: 'fiesta',
      intro: 'Malecón, 10:30 p. m. Parejas, bocinas lejanas y olor a sal. Abajo se ve el brillo de la fiesta.',
      clave: 'tito', necesarios: 2, boton: 'Responder a Tito',
      objetos: [
        { id: 'banco', icono: '🪑', etiqueta: 'Banco de piedra', x: 20, y: 62,
          texto: 'Aquí Luna lloró de risa el día que renunció a su trabajo. La escuchaste hasta que amaneció. Escuchar también es una forma de quedarse.' },
        { id: 'papel', icono: '📄', etiqueta: 'Papel doblado', x: 48, y: 76, requiere: 'banco',
          texto: 'Entre las piedras, una lista con letra de Luna: cosas que le gustaría que alguien le dijera sin que ella lo pida. No hay nombre, pero sabes que es sobre ti.' },
        { id: 'tito', icono: '🧑‍🎤', etiqueta: 'Tito, tu pana', x: 78, y: 50,
          texto: 'Tito llega con dos vasos. “Ven a la otra fiesta, la de los muchachos. Una hora y nadie se entera. Mañana te portas bien.”' }
      ]
    },
    fiesta: {
      titulo: 'La playa', bg: 'bg-fiesta', decision: 'd3', siguiente: null,
      intro: 'La playa, 11:45 p. m. Luces, humo de cocina, música por todas partes. Entre la gente, Luna baila con sus amigas.',
      clave: 'luna', necesarios: 2, boton: 'Acercarme a Luna',
      objetos: [
        { id: 'luna', icono: '💃', etiqueta: 'Luna', x: 60, y: 45,
          texto: 'Te ve. Su sonrisa dura un segundo y se apaga. Un tipo se le acerca demasiado. Ella no lo mira: te mira a ti, esperando a ver qué haces.' },
        { id: 'vaso', icono: '🍹', etiqueta: 'Un vaso sin dueño', x: 25, y: 62,
          texto: 'Alguien te ofrece un trago. Todos parecen pasarla bien sin pensar demasiado. Por un segundo envidias esa ligereza.' },
        { id: 'concha', icono: '🐚', etiqueta: 'Concha en la arena', x: 85, y: 76, requiere: 'caja',
          texto: 'Una concha igual a las de los aretes. En tu bolsillo, la cajita pesa más que antes.' }
      ]
    }
  },
  // Cada opción modifica Lealtad (L) y Sinceridad (S)
  decisiones: {
    d1: { titulo: 'El mensaje de Mía', texto: 'Tu pulgar queda sobre la pantalla. ¿Qué haces con el mensaje?', opciones: [
      { texto: 'Lo borro y bloqueo el número', L: 1, S: 0, consecuencia: 'Sientes alivio y un poco de vacío. Cerraste una puerta, pero Luna no sabe que alguna vez estuvo abierta.' },
      { texto: 'Se lo enseñaré a Luna', L: 1, S: 1, consecuencia: 'Guardas el celular con el mensaje intacto. Será incómodo, pero será verdad.' },
      { texto: 'Respondo: “Todo bien, gracias”', L: -1, S: -1, consecuencia: 'Un mensaje corto, inocente. Eso crees. Mía responde en segundos.' } ] },
    d2: { titulo: 'La oferta de Tito', texto: 'Tito espera con los vasos en la mano. Desde aquí, la fiesta de Luna suena cerca.', opciones: [
      { texto: 'Voy directo donde Luna', L: 1, S: 0, consecuencia: 'Tito se encoge de hombros. “Qué aburrido”, dice. Bajas las escaleras de la playa sin mirar atrás.' },
      { texto: 'Le digo que esta noche hablaré claro con Luna', L: 1, S: 1, consecuencia: 'Tito se queda en silencio. “Pues ve”, dice. Es la primera vez que dices en voz alta lo que piensas hacer.' },
      { texto: 'Voy con Tito “solo un rato”', L: -1, S: 0, consecuencia: 'Un rato se convierte en dos. Cuando llegas a la playa, ya pesa más la culpa que el calor.' } ] },
    d3: { titulo: 'Frente a Luna', texto: 'El tipo sigue demasiado cerca. Luna te sostiene la mirada. La música no se detiene.', opciones: [
      { texto: 'Me acerco y le digo con calma lo que siento', L: 1, S: 1, consecuencia: 'Hablas bajo, sin ensayar. Ella deja de bailar y te escucha completo.' },
      { texto: 'Bailo cerca de ella sin decir nada', L: 0, S: 0, consecuencia: 'Ella sonríe de lado. Estás ahí, pero las palabras se quedan en tu pecho.' },
      { texto: 'Aparto al tipo y armo un escándalo', L: -1, S: -1, consecuencia: 'Se hace un círculo de gente. Luna te mira como si no te reconociera.' } ] }
  },
  finales: {
    A: { titulo: 'Bonito de verdad',
      texto: 'Le cuentas todo: el mensaje, el miedo, lo que escondías. Luna calla un momento y luego te toma de la mano para llevarte hacia el agua. Portarte bien nunca fue quedarte callado: fue ser honesto cuando era incómodo.',
      reflexion: 'Portarse bonito no es no hacer nada malo; es hacer a tiempo lo que cuida.' },
    B: { titulo: 'Bonito, pero callado',
      texto: 'Te quedas a su lado toda la noche. No fallaste, y ella lo sabe. Al amanecer le preguntas si todo está bien y responde: “Me gustaría que me lo dijeras tú”. Hay lealtad, pero falta voz.',
      reflexion: 'Ser fiel sin decirlo es solo la mitad de la historia.' },
    C: { titulo: 'Bonito solo de nombre',
      texto: 'La noche te arrastra. Cuando por fin buscas a Luna, la arena está vacía y tu celular lleno de excusas sin enviar. Nadie te obligó, y nadie te detuvo.',
      reflexion: 'Las buenas intenciones no cuentan hasta que se vuelven acciones.' }
  }
};
const TOTAL_OBJETOS = Object.values(HISTORIA.escenas).reduce((n, e) => n + e.objetos.length, 0);
const ORDEN = Object.keys(HISTORIA.escenas);

/* ---------- 2. ESTADO Y PERSISTENCIA ---------- */
const CLAVE_GUARDADO = 'me-porto-bonito-v1';
const estadoInicial = () => ({ pantalla: 'intro', escena: 'balcon', vistos: [], registro: [], L: 0, S: 0, final: null });
let estado = estadoInicial();

function guardar() { try { localStorage.setItem(CLAVE_GUARDADO, JSON.stringify(estado)); } catch (e) { /* sin almacenamiento */ } }
function cargar() {
  try { const g = JSON.parse(localStorage.getItem(CLAVE_GUARDADO)); return g && g.pantalla ? g : null; }
  catch (e) { return null; }
}

/* ---------- 3. UTILIDADES ---------- */
const $ = (s) => document.querySelector(s);
const escenaActual = () => HISTORIA.escenas[estado.escena];
function boton(texto, fn, clase = 'btn') {
  const b = document.createElement('button');
  b.className = clase; b.textContent = texto; b.addEventListener('click', fn);
  return b;
}
const pista = (t) => { $('#pista').textContent = t; };

/* Navegación entre pantallas sin recargar */
function mostrar(pantalla) {
  estado.pantalla = pantalla;
  document.querySelectorAll('.screen').forEach((s) => s.classList.toggle('active', s.dataset.screen === pantalla));
  $('#hud').hidden = pantalla === 'intro';
  guardar();
}

/* ---------- 4. EXPLORACIÓN ---------- */
function renderEscena() {
  const e = escenaActual();
  $('#escena').className = 'stage ' + e.bg;
  $('#escena-titulo').textContent = e.titulo;
  $('#escena-intro').textContent = e.intro;
  pista('');
  const cont = $('#objetos');
  cont.innerHTML = '';
  e.objetos.forEach((o) => {
    const bloqueado = o.requiere && !estado.vistos.includes(o.requiere);
    const b = document.createElement('button');
    b.className = 'objeto' + (estado.vistos.includes(o.id) ? ' visto' : '') + (bloqueado ? ' bloqueado' : '');
    b.style.left = o.x + '%'; b.style.top = o.y + '%';
    b.textContent = o.icono;
    b.setAttribute('aria-label', bloqueado ? 'Objeto bloqueado' : o.etiqueta);
    b.addEventListener('mouseover', () => pista(bloqueado ? 'Aún no sabes por qué esto importa…' : o.etiqueta));
    b.addEventListener('mouseout', () => pista(''));
    b.addEventListener('click', () => (bloqueado ? pista('Descubre algo más antes de abrir esto.') : abrirObjeto(o)));
    cont.append(b);
  });
  actualizarProgreso();
  mostrar('explorar');
}

function abrirObjeto(o) {
  if (!estado.vistos.includes(o.id)) estado.vistos.push(o.id);
  guardar();
  $('#panel-icono').textContent = o.icono;
  $('#panel-titulo').textContent = o.etiqueta;
  $('#panel-texto').textContent = o.texto;
  $('#panel').showModal();
}

function actualizarProgreso() {
  const e = escenaActual();
  const vistosAqui = e.objetos.filter((o) => estado.vistos.includes(o.id)).length;
  const listo = estado.vistos.includes(e.clave) && vistosAqui >= e.necesarios;
  const btn = $('#btn-decidir');
  btn.disabled = !listo;
  btn.textContent = listo ? e.boton : 'Explora para decidir…';
  $('#estado-escena').textContent = `Pistas aquí: ${vistosAqui}/${e.objetos.length}`;
  $('#hud-escena').textContent = `Escena ${ORDEN.indexOf(estado.escena) + 1}/${ORDEN.length} · ${e.titulo}`;
  $('#hud-recuerdos').textContent = estado.vistos.length;
  $('#hud-barra').style.width = (estado.vistos.length / TOTAL_OBJETOS) * 100 + '%';
}

/* ---------- 5. DECISIONES ---------- */
function abrirDecision() {
  const d = HISTORIA.decisiones[escenaActual().decision];
  $('#dec-titulo').textContent = d.titulo;
  $('#dec-texto').textContent = d.texto;
  const cont = $('#dec-opciones');
  cont.innerHTML = '';
  d.opciones.forEach((o, i) => cont.append(boton(o.texto, () => elegir(d, i))));
  $('#decision').showModal();
}

function elegir(d, i) {
  const o = d.opciones[i];
  const e = escenaActual();
  estado.L += o.L; estado.S += o.S;
  estado.registro.push({ titulo: d.titulo, eleccion: o.texto });
  if (e.siguiente) estado.escena = e.siguiente; else estado.final = calcularFinal();
  guardar();
  $('#dec-titulo').textContent = 'Consecuencia';
  $('#dec-texto').textContent = o.consecuencia;
  const cont = $('#dec-opciones');
  cont.innerHTML = '';
  cont.append(boton('Continuar', () => {
    $('#decision').close();
    estado.final ? mostrarFinal() : renderEscena();
  }));
}


function calcularFinal() {
  if (estado.L <= 0) return 'C';
  return estado.S >= 2 ? 'A' : 'B';
}


function mostrarFinal() {
  const f = HISTORIA.finales[estado.final];
  let texto = f.texto;
  if (estado.final !== 'C' && estado.vistos.includes('caja')) texto += ' Esa noche, los aretes de concha por fin encuentran dueña.';
  if (estado.vistos.length === TOTAL_OBJETOS) texto += ' Descubriste todos los recuerdos: sabes por qué importaba cada elección.';
  $('#final-etiqueta').textContent = 'Final ' + estado.final + ' de 3';
  $('#final-titulo').textContent = f.titulo;
  $('#final-texto').textContent = texto;
  $('#final-reflexion').textContent = f.reflexion;
  const ul = $('#registro');
  ul.innerHTML = '';
  estado.registro.forEach((r) => {
    const li = document.createElement('li');
    const b = document.createElement('b');
    b.textContent = r.titulo + ': ';
    li.append(b, r.eleccion);
    ul.append(li);
  });
  $('#final-stats').textContent = `Lealtad ${estado.L} · Sinceridad ${estado.S} · Recuerdos ${estado.vistos.length}/${TOTAL_OBJETOS}`;
  actualizarProgreso();
  mostrar('final');
}


function reiniciar() {
  try { localStorage.removeItem(CLAVE_GUARDADO); } catch (e) { /* nada */ }
  estado = estadoInicial();
  $('#btn-continuar').hidden = true;
  mostrar('intro');
}

function retomar() {
  if (estado.final) mostrarFinal();
  else if (estado.pantalla === 'explorar') renderEscena();
  else mostrar(estado.pantalla);
}

document.addEventListener('DOMContentLoaded', () => {
  const guardado = cargar();
  if (guardado && guardado.pantalla !== 'intro') $('#btn-continuar').hidden = false;
  $('#btn-comenzar').addEventListener('click', () => { estado = estadoInicial(); mostrar('personaje'); });
  $('#btn-continuar').addEventListener('click', () => { estado = guardado; retomar(); });
  $('#btn-personaje').addEventListener('click', renderEscena);
  $('#btn-decidir').addEventListener('click', abrirDecision);
  $('#panel-cerrar').addEventListener('click', () => $('#panel').close());
  $('#panel').addEventListener('close', renderEscena);
  $('#decision').addEventListener('cancel', (ev) => ev.preventDefault()); // la decisión no se puede saltar
  $('#btn-reiniciar').addEventListener('click', reiniciar);
  $('#btn-final-reiniciar').addEventListener('click', reiniciar);
});
