// ============================================================
// leccion.js — lección estilo Duolingo: tarjetas, preguntas, vidas y XP
// Solo se entra desde aprender.html (si no, te devuelve allá).
// ============================================================
import { crearMascota } from './mascota.js';

const $ = id => document.getElementById(id);
const curso = window.CURSOS.find(c => c.id === window.CURSO_ID);
const total = curso.niveles.length;
const progreso0 = window.Progreso.leer();
const desbloqueado = total;   // todos los niveles abiertos
const numero = parseInt(new URLSearchParams(location.search).get('nivel'), 10);

if (!numero || numero < 1 || numero > desbloqueado) {
  location.replace('aprender.html');
} else {
  iniciar();
}

function iniciar() {
  const nivel = curso.niveles[numero - 1];
  const practica = progreso0.completados.includes(numero);

  // ---------- Estado de la lección ----------
  let vidas = 5;
  let fallos = 0;
  let aciertosPrimera = 0;
  let hechos = 0;
  let i = 0;

  let respondido = false;
  let elegida = null;
  let sonidoOn = true;

  let impu = crearMascota($('mascota3d'));

  const pasos = [
    ...nivel.lecciones.map((l, k) => ({
      tipo: 'leccion',
      titulo: l.titulo,
      texto: l.texto,

      imagen:
        k === 0
          ? nivel.imagen
          : null,

      dato:
        k === nivel.lecciones.length - 1
          ? nivel.dato
          : null
    })),

    ...nivel.preguntas.map(p => ({
      tipo: 'pregunta',
      pregunta: p.pregunta,
      opciones: p.opciones,
      correcta: p.correcta,
      porque: p.porque,
      reintento: false
    }))
  ];

  const inicial = pasos.length;

  const globo = $('globo');
  const opciones = $('opciones');
  const pie = $('pie');
  const mensajePie = $('mensajePie');
  const btnAccion = $('btnAccion');


  // ==========================================================
  // SONIDOS
  // ==========================================================

  let audio;

  function tono(notas) {
    if (!sonidoOn) return;

    try {
      audio =
        audio ||
        new (
          window.AudioContext ||
          window.webkitAudioContext
        )();

      const t0 = audio.currentTime;

      notas.forEach((f, k) => {
        const o = audio.createOscillator();
        const g = audio.createGain();

        o.type = 'triangle';
        o.frequency.value = f;

        g.gain.setValueAtTime(
          0.18,
          t0 + k * 0.12
        );

        g.gain.exponentialRampToValueAtTime(
          0.001,
          t0 + k * 0.12 + 0.25
        );

        o.connect(g).connect(
          audio.destination
        );

        o.start(
          t0 + k * 0.12
        );

        o.stop(
          t0 + k * 0.12 + 0.28
        );
      });

    } catch (e) {
      // Si el navegador no permite audio,
      // la lección sigue funcionando.
    }
  }


  $('btnSonido').addEventListener(
    'click',
    () => {
      sonidoOn = !sonidoOn;

      $('btnSonido').textContent =
        sonidoOn ? '🔊' : '🔇';
    }
  );


  // ==========================================================
  // MOSTRAR CADA PASO
  // ==========================================================

  function mostrar() {
    if (i >= pasos.length) {
      return terminar();
    }

    const p = pasos[i];

    respondido = false;
    elegida = null;

    pie.className = 'pie-lec';
    mensajePie.innerHTML = '';

    globo.style.animation = 'none';

    void globo.offsetWidth;

    globo.style.animation = '';


    // --------------------------------------------------------
    // LECCIÓN
    // --------------------------------------------------------

    if (p.tipo === 'leccion') {

      globo.innerHTML = `
        ${
          p.imagen
            ? `
              <img
                src="${p.imagen}"
                alt=""
                style="
                  width:100%;
                  max-width:340px;
                  border-radius:18px;
                  margin:0 auto 12px;
                  display:block;
                "
              >
            `
            : ''
        }

        <p class="etiqueta-lec">
          Aprende
        </p>

        <h2>
          ${p.titulo}
        </h2>

        <p>
          ${p.texto}
        </p>

        ${
          p.dato
            ? `
              <p
                style="
                  margin-top:14px;
                  padding:10px 14px;
                  border-radius:12px;
                  background:rgba(79,195,247,.15);
                "
              >
                💡 ${p.dato}
              </p>
            `
            : ''
        }
      `;

      opciones.innerHTML = '';

      btnAccion.textContent =
        'ENTENDIDO';

      btnAccion.disabled =
        false;
    }


    // --------------------------------------------------------
    // PREGUNTA
    // --------------------------------------------------------

    else {

      globo.innerHTML = `
        <p class="etiqueta-lec">
          ${
            p.reintento
              ? 'Inténtalo otra vez'
              : 'Pregunta'
          }
        </p>

        <h2>
          ${p.pregunta}
        </h2>
      `;


      const mezcladas =
        p.opciones
          .map(
            (texto, j) => ({
              texto,
              j
            })
          )
          .sort(
            () =>
              Math.random() - 0.5
          );


      opciones.innerHTML =
        mezcladas.map(
          (o, k) => `
            <button
              class="op"
              type="button"
              data-j="${o.j}"
              style="--k:${k}"
            >
              <span class="tecla">
                ${k + 1}
              </span>

              ${o.texto}
            </button>
          `
        ).join('');


      btnAccion.textContent =
        'COMPROBAR';

      btnAccion.disabled =
        true;
    }


    actualizarProgreso();
  }


  // ==========================================================
  // ACTUALIZAR PROGRESO
  // ==========================================================

  function actualizarProgreso() {

    const pct =
      Math.round(
        hechos /
        inicial *
        100
      );


    $('relleno').style.width =
      pct + '%';


    $('progresoLec')
      .setAttribute(
        'aria-valuenow',
        pct
      );
  }


  // ==========================================================
  // ELEGIR RESPUESTA
  // ==========================================================

  opciones.addEventListener(
    'click',
    e => {

      const b =
        e.target.closest('.op');


      if (
        !b ||
        respondido
      ) {
        return;
      }


      opciones
        .querySelectorAll('.op')
        .forEach(
          o =>
            o.classList.remove(
              'sel'
            )
        );


      b.classList.add(
        'sel'
      );


      elegida = b;

      btnAccion.disabled =
        false;
    }
  );


  // ==========================================================
  // TECLADO
  // ==========================================================

  addEventListener(
    'keydown',
    e => {

      if (!$('final').hidden) {
        return;
      }


      if (
        ['1', '2', '3'].includes(e.key) &&
        !respondido
      ) {

        opciones
          .querySelectorAll('.op')
          [Number(e.key) - 1]
          ?.click();
      }


      if (
        e.key === 'Enter' &&
        !btnAccion.disabled &&
        document.activeElement !==
          $('btnSalir')
      ) {

        e.preventDefault();

        btnAccion.click();
      }
    }
  );


  // ==========================================================
  // BOTÓN PRINCIPAL
  // ==========================================================

  btnAccion.addEventListener(
    'click',
    () => {

      const p = pasos[i];


      if (p.tipo === 'leccion') {

        hechos++;

        i++;

        mostrar();
      }

      else if (!respondido) {

        comprobar(p);
      }

      else if (vidas === 0) {

        sinVidas();
      }

      else {

        i++;

        mostrar();
      }
    }
  );


  // ==========================================================
  // COMPROBAR
  // ==========================================================

  function comprobar(p) {

    respondido = true;


    const buena =
      Number(
        elegida.dataset.j
      ) === p.correcta;


    opciones
      .querySelectorAll('.op')
      .forEach(
        o => {

          o.disabled = true;


          if (
            Number(o.dataset.j) ===
            p.correcta
          ) {

            o.classList.add(
              'correcta'
            );
          }
        }
      );


    // --------------------------------------------------------
    // CORRECTA
    // --------------------------------------------------------

    if (buena) {

      const frases = [
        '¡Correcto!',
        '¡Excelente!',
        '¡Muy bien!',
        '¡Así se hace!',
        '¡Perfecto!'
      ];


      pie.className =
        'pie-lec ok';


      mensajePie.innerHTML = `
        <strong>
          ${
            frases[
              Math.floor(
                Math.random() *
                frases.length
              )
            ]
          }
        </strong>

        ${p.porque || ''}
      `;


      if (!p.reintento) {

        aciertosPrimera++;

      }


      hechos++;


      impu.estado(
        'feliz'
      );


      tono([
        660,
        880
      ]);
    }


    // --------------------------------------------------------
    // INCORRECTA
    // --------------------------------------------------------

    else {

      elegida.classList.remove(
        'correcta'
      );


      elegida.classList.add(
        'incorrecta'
      );


      pie.className =
        'pie-lec mal';


      mensajePie.innerHTML = `
        <strong>
          Respuesta correcta:
        </strong>

        ${p.opciones[p.correcta]}

        ${
          p.porque
            ? ' — ' + p.porque
            : ''
        }
      `;


      vidas--;

      fallos++;


      $('nVidas').textContent =
        vidas;


      $('vidas').classList.remove(
        'golpe'
      );


      void $('vidas').offsetWidth;


      $('vidas').classList.add(
        'golpe'
      );


      pasos.push({
        ...p,
        reintento: true
      });


      impu.estado(
        'triste'
      );


      tono([
        240,
        180
      ]);
    }


    btnAccion.textContent =
      'CONTINUAR';


    actualizarProgreso();
  }


  // ==========================================================
  // SALIR
  // ==========================================================

  $('btnSalir').addEventListener(
    'click',
    () => {

      if (
        confirm(
          '¿Salir de la lección? Perderás el avance de esta lección.'
        )
      ) {

        location.href =
          'aprender.html';
      }
    }
  );


  // ==========================================================
  // PANTALLA FINAL
  // ==========================================================

  function pantallaFinal(
    html,
    estadoImpu
  ) {

    impu.destruir();


    $('app').hidden =
      true;


    const f =
      $('final');


    f.innerHTML =
      html;


    f.hidden =
      false;


    const impuFinal =
      crearMascota(
        $('mascotaFinal')
      );


    impuFinal.estado(
      estadoImpu
    );


    if (
      estadoImpu ===
      'triste'
    ) {

      setTimeout(
        () =>
          impuFinal.estado(
            'triste'
          ),
        1700
      );
    }
  }


  // ==========================================================
  // TERMINAR
  // ==========================================================

  function terminar() {

    const totalP =
      nivel.preguntas.length;


    let xp = 0;


    if (!practica) {

      xp =
        aciertosPrimera * 10 +
        (
          fallos === 0
            ? 10
            : 0
        );


      const pr =
        window.Progreso.leer();


      pr.completados.push(
        numero
      );


      pr.puntos +=
        xp;


      window.Progreso.guardar(
        pr
      );
    }


    const racha =
      practica
        ? window.Progreso.racha()
        : window.Progreso.registrarDia();


    const precision =
      Math.round(
        aciertosPrimera /
        totalP *
        100
      );


    pantallaFinal(
      `
        <div class="mascota-final">
          <canvas id="mascotaFinal">
          </canvas>
        </div>

        <h1>
          ${
            practica
              ? '¡Buen repaso!'
              : '¡Nivel completado!'
          }
        </h1>

        <p>
          ${nivel.icono}
          ${nivel.titulo}

          ${
            practica
              ? ' · práctica sin puntos'
              : ''
          }
        </p>

        <div class="stats-final">

          <div class="stat amb">
            <small>
              XP GANADA
            </small>

            <b>
              +${xp}
            </b>
          </div>


          <div class="stat cian">
            <small>
              PRECISIÓN
            </small>

            <b>
              ${precision}%
            </b>
          </div>


          <div class="stat">
            <small>
              RACHA
            </small>

            <b>
              🔥 ${racha}
            </b>
          </div>

        </div>


        <div class="botones-final">

          <a
            class="boton boton-principal"
            href="aprender.html"
          >
            CONTINUAR
          </a>

        </div>
      `,

      'celebrar'
    );


    confeti();


    tono([
      523,
      659,
      784,
      1047
    ]);
  }


  // ==========================================================
  // SIN VIDAS
  // ==========================================================

  function sinVidas() {

    pantallaFinal(
      `
        <div class="mascota-final">
          <canvas id="mascotaFinal">
          </canvas>
        </div>

        <h1>
          ¡Te quedaste sin vidas!
        </h1>

        <p>
          No pasa nada. Repasa las lecciones y vuelve a intentarlo.
        </p>

        <div
          class="botones-final"
          style="margin-top:22px"
        >

          <a
            class="boton boton-principal"
            href="leccion.html?nivel=${numero}"
          >
            INTENTAR DE NUEVO
          </a>

          <a
            class="boton boton-borde"
            href="aprender.html"
          >
            SALIR
          </a>

        </div>
      `,

      'triste'
    );


    tono([
      300,
      240,
      180
    ]);
  }


  // ==========================================================
  // COMENZAR
  // ==========================================================

  mostrar();
}


// ============================================================
// CONFETI
// ============================================================

function confeti() {

  if (
    matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches
  ) {
    return;
  }


  const lienzo =
    document.createElement(
      'canvas'
    );


  lienzo.className =
    'confeti';


  lienzo.width =
    innerWidth;


  lienzo.height =
    innerHeight;


  document.body.appendChild(
    lienzo
  );


  const g =
    lienzo.getContext(
      '2d'
    );


  const colores = [
    '#2fd8d3',
    '#ffc46b',
    '#f4f6ff',
    '#3d8bf2',
    '#ff7aa8'
  ];


  const piezas =
    Array.from(
      {
        length: 150
      },

      () => ({

        x:
          Math.random() *
          lienzo.width,

        y:
          -20 -
          Math.random() *
          lienzo.height *
          0.5,

        w:
          6 +
          Math.random() *
          8,

        h:
          8 +
          Math.random() *
          10,

        vy:
          2 +
          Math.random() *
          4,

        vx:
          -1.5 +
          Math.random() *
          3,

        giro:
          Math.random() *
          Math.PI,

        vg:
          -0.2 +
          Math.random() *
          0.4,

        color:
          colores[
            Math.floor(
              Math.random() *
              colores.length
            )
          ]
      })
    );


  const inicio =
    performance.now();


  (
    function cuadro(ahora) {

      g.clearRect(
        0,
        0,
        lienzo.width,
        lienzo.height
      );


      piezas.forEach(
        p => {

          p.x += p.vx;

          p.y += p.vy;

          p.giro += p.vg;


          g.save();


          g.translate(
            p.x,
            p.y
          );


          g.rotate(
            p.giro
          );


          g.fillStyle =
            p.color;


          g.fillRect(
            -p.w / 2,
            -p.h / 2,
            p.w,
            p.h
          );


          g.restore();
        }
      );


      if (
        ahora - inicio <
        3500
      ) {

        requestAnimationFrame(
          cuadro
        );

      }

      else {

        lienzo.remove();

      }

    }
  )(inicio);
}