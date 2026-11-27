// ============================================================
// aprender.js — ruta de niveles (la ÚNICA entrada a las lecciones)
// Todos los niveles están abiertos. Funciona para cualquier curso.
// ============================================================
import { crearMascota } from './mascota.js';

const curso = window.CURSOS.find(c => c.id === window.CURSO_ID);
const total = curso.niveles.length;
const progreso = window.Progreso.leer();
const reducir = matchMedia('(prefers-reduced-motion: reduce)').matches;
const $ = id => document.getElementById(id);

// Primer nivel sin completar (0 si ya hiciste todos)
const primero = curso.niveles.findIndex((_, i) => !progreso.completados.includes(i + 1)) + 1;

// ---------- Estadísticas ----------
$('stRacha').textContent = window.Progreso.racha();
$('stXp').textContent = progreso.puntos;

// ---------- Dibujar la ruta ----------
function estadoDe(num) {
  return progreso.completados.includes(num) ? 'hecho' : 'actual';   // nada bloqueado
}

let html = '';
let modulo = '', unidad = 0;
curso.niveles.forEach((n, i) => {
  const num = i + 1;
  if (n.modulo !== modulo) {
    unidad++;
    modulo = n.modulo;
    html += `<div class="unidad"><small>UNIDAD ${unidad}</small><h2>${modulo}</h2></div>`;
  }
  const estado = estadoDe(num);
  const x = Math.round(Math.sin(i * 0.95) * 68);                 // curva en zigzag
  html += `
    <div class="fila-punto" style="--x:${x}px">
      ${num === primero ? '<span class="burbuja">¡EMPEZAR!</span>' : ''}
      <button class="punto ${estado}" style="--i:${i}" data-n="${num}" type="button"
        aria-label="Nivel ${num}: ${n.titulo} (${estado})">
        ${n.icono}${estado === 'hecho' ? '<span class="estrella">★</span>' : ''}
      </button>
    </div>`;
});
$('camino').innerHTML = html;

// ---------- Hoja inferior al tocar un nivel ----------
const hoja = $('hoja'), fondo = $('fondoHoja'), boton = $('hojaBoton');

function abrirHoja(num) {
  const n = curso.niveles[num - 1];
  const estado = estadoDe(num);
  $('hojaModulo').textContent = `Nivel ${num} · ${n.modulo}`;
  $('hojaTitulo').textContent = `${n.icono} ${n.titulo}`;
  const xp = n.preguntas.length * 10 + 10;
  $('hojaTexto').textContent = estado === 'hecho'
    ? '¡Ya lo completaste! Puedes repasarlo sin ganar puntos.'
    : `${n.lecciones.length} lecciones y ${n.preguntas.length} preguntas · hasta +${xp} XP`;
  boton.textContent = estado === 'hecho' ? 'PRACTICAR DE NUEVO' : 'EMPEZAR';
  boton.href = `leccion.html?nivel=${num}`;
  boton.onclick = null;
  hoja.hidden = false;
  fondo.hidden = false;
  boton.focus();
}
function cerrarHoja() { hoja.hidden = true; fondo.hidden = true; }

$('camino').addEventListener('click', e => {
  const p = e.target.closest('.punto');
  if (p) abrirHoja(Number(p.dataset.n));
});
fondo.addEventListener('click', cerrarHoja);
addEventListener('keydown', e => { if (e.key === 'Escape') cerrarHoja(); });

// ---------- Panel lateral ----------
const pct = window.Progreso.porcentaje(total);
document.querySelector('.tarjeta-progreso h2').textContent = curso.titulo;
$('rangoLateral').textContent = window.Progreso.rango(total);
$('textoProgreso').textContent = `${progreso.completados.length} de ${total} niveles · ${pct}%`;
requestAnimationFrame(() => { $('barraXp').style.width = pct + '%'; });

let mensaje;
if (progreso.completados.length === 0) mensaje = '¡Hola! Soy Impu 🤖. Elige el nivel que quieras para empezar.';
else if (progreso.completados.length >= total) mensaje = '¡Lo lograste! Eres un Maestro digital 🏆';
else mensaje = `Vas por el nivel ${primero}. ¡Tú puedes!`;
$('globoImpu').textContent = mensaje;

$('btnReiniciar').addEventListener('click', () => {
  if (confirm('¿Seguro que quieres borrar el progreso de este curso?')) {
    window.Progreso.reiniciar();
    location.reload();
  }
});

// ---------- Mascota 3D ----------
const impu = crearMascota($('mascota3d'));
setTimeout(() => impu.estado('feliz'), 600);
$('mascota3d').addEventListener('click', () => impu.estado('feliz'));

// Lleva la vista al primer nivel pendiente
setTimeout(() => {
  document.querySelector('.fila-punto .burbuja')?.parentElement.scrollIntoView({ block: 'center', behavior: reducir ? 'auto' : 'smooth' });
}, 500);