// ============================================================
// home.js — tarjetas de cursos y laptop 3D realista
// ============================================================
import * as THREE from 'three';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';

/* ------------------------------------------------------------
   PARTE 1: datos y tarjetas de cursos
   ------------------------------------------------------------ */
const progreso = window.Progreso.leer();
const cursoCompu = window.CURSOS.find(c => c.id === 'computacion');
const totalNiveles = cursoCompu.niveles.length;
const nivelActual = window.Progreso.nivelActual(totalNiveles);
const porcentaje = window.Progreso.porcentaje(totalNiveles);
const rango = window.Progreso.rango(totalNiveles);

document.getElementById('totalNiveles').textContent = totalNiveles;
document.getElementById('rangoTexto').textContent = rango;
document.getElementById('rachaTexto').textContent = window.Progreso.racha();

// El botón de la portada lleva a la ruta de niveles de Computación básica
const btnComenzar = document.getElementById('btnComenzar');
btnComenzar.href = 'aprender.html?curso=computacion';
if (progreso.completados.length > 0) btnComenzar.textContent = 'Continuar aprendiendo';

// Cada curso guarda su avance con su propia clave
function leerCurso(id) {
  const clave = id === 'computacion' ? 'impulsoDigitalProgreso' : 'impulsoDigitalProgreso_' + id;
  try {
    const d = JSON.parse(localStorage.getItem(clave));
    if (d && Array.isArray(d.completados)) return d;
  } catch (e) { /* sin datos: se empieza de cero */ }
  return { completados: [], puntos: 0 };
}

// ----- Tarjetas de cursos -----
const lista = document.getElementById('listaCursos');
window.CURSOS.forEach(curso => {
  const t = document.createElement('article');
  t.className = 'tarjeta' + (curso.disponible ? ' tarjeta-activa' : '');
  let html = `
    <span class="etiqueta ${curso.disponible ? 'etiqueta-activa' : ''}">${curso.disponible ? 'Disponible' : 'Próximamente'}</span>
    <h3>${curso.titulo}</h3>
    <p>${curso.descripcion}</p>`;
  if (curso.disponible) {
    const p = leerCurso(curso.id);
    const total = curso.niveles.length;
    const pct = Math.round(p.completados.length / total * 100);
    html += `
      <div class="barra-progreso" aria-label="Progreso ${pct}%"><span style="width:${pct}%"></span></div>
      <p>${p.completados.length} de ${total} niveles · ${p.puntos} pts</p>
      <a class="boton boton-principal" href="aprender.html?curso=${curso.id}">Entrar al curso</a>`;
  }
  t.innerHTML = html;
  lista.appendChild(t);
});

/* ------------------------------------------------------------
   PARTE 2: ESCENA 3D
   ------------------------------------------------------------ */
const canvas = document.getElementById('escena3d');
const contenedor = canvas.parentElement;
const reducirMovimiento = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

// ----- Renderizador -----
const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
renderer.outputColorSpace = THREE.SRGBColorSpace;
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.1;
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;

const escena = new THREE.Scene();
const pmrem = new THREE.PMREMGenerator(renderer);
escena.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture; // reflejos reales

const camara = new THREE.PerspectiveCamera(30, 1, 0.1, 50);
camara.position.set(0, 2.9, 9.2);
camara.lookAt(0, 0.6, 0.3);

// ----- Luces -----
const luz = new THREE.DirectionalLight(0xffffff, 1.7);
luz.position.set(3, 6, 4);
luz.castShadow = true;
luz.shadow.mapSize.set(2048, 2048);
Object.assign(luz.shadow.camera, { left: -6, right: 6, top: 6, bottom: -6 });
luz.shadow.radius = 6;
luz.shadow.bias = -0.0004;
escena.add(luz);

const luzContorno = new THREE.DirectionalLight(0x2fd8d3, 0.8); // luz cian de borde
luzContorno.position.set(-4, 3, -4);
escena.add(luzContorno);

// ----- Materiales -----
const aluminio = new THREE.MeshStandardMaterial({ color: 0xc3c9d4, metalness: 1, roughness: 0.3 });
const aluminioOscuro = new THREE.MeshStandardMaterial({ color: 0x2f343f, metalness: 0.9, roughness: 0.45 });
const matTecla = new THREE.MeshStandardMaterial({ color: 0x12151b, metalness: 0.1, roughness: 0.55 });
const matMarco = new THREE.MeshStandardMaterial({ color: 0x04050a, roughness: 0.4 });

// Todo va dentro de "mundo" para poder escalarlo en pantallas angostas
const mundo = new THREE.Group();
escena.add(mundo);

/* ---------- LAPTOP ---------- */
const laptop = new THREE.Group();
mundo.add(laptop);

const ANCHO = 3.2, FONDO = 2.2, ALTO_BASE = 0.16;
const base = new THREE.Mesh(new RoundedBoxGeometry(ANCHO, ALTO_BASE, FONDO, 6, 0.06), aluminio);
base.castShadow = true;
base.receiveShadow = true;
laptop.add(base);

const hundido = new THREE.Mesh(new RoundedBoxGeometry(3.0, 0.02, 1.15, 3, 0.01), aluminioOscuro);
hundido.position.set(0, ALTO_BASE / 2, -0.4);
laptop.add(hundido);

// Luz de teclado: se ve entre las teclas y se enciende al abrir la tapa
const luzTeclado = new THREE.Mesh(
  new THREE.PlaneGeometry(2.98, 1.0),
  new THREE.MeshBasicMaterial({ color: 0x2fd8d3, transparent: true, opacity: 0, toneMapped: false })
);
luzTeclado.rotation.x = -Math.PI / 2;
luzTeclado.position.set(0, ALTO_BASE / 2 + 0.013, -0.3);
laptop.add(luzTeclado);

// Teclas: 5 filas x 14 columnas (un solo InstancedMesh = rápido)
const COLS = 14, FILAS = 5;
const teclas = new THREE.InstancedMesh(new RoundedBoxGeometry(0.17, 0.04, 0.17, 2, 0.02), matTecla, COLS * FILAS);
const mat4 = new THREE.Matrix4();
let idx = 0;
for (let f = 0; f < FILAS; f++) {
  for (let c = 0; c < COLS; c++) {
    mat4.setPosition((c - (COLS - 1) / 2) * 0.205, ALTO_BASE / 2 + 0.025, -0.7 + f * 0.2);
    teclas.setMatrixAt(idx++, mat4);
  }
}
teclas.castShadow = true;
laptop.add(teclas);

const espacio = new THREE.Mesh(new RoundedBoxGeometry(1.5, 0.04, 0.17, 2, 0.02), matTecla);
espacio.position.set(0, ALTO_BASE / 2 + 0.025, 0.3);
laptop.add(espacio);

const trackpad = new THREE.Mesh(
  new RoundedBoxGeometry(1.1, 0.012, 0.62, 3, 0.006),
  new THREE.MeshStandardMaterial({ color: 0xaab1bd, metalness: 0.8, roughness: 0.25 })
);
trackpad.position.set(0, ALTO_BASE / 2 + 0.004, 0.76);
laptop.add(trackpad);

// ----- Tapa (gira sobre la bisagra) -----
const ALTO_TAPA = 2.1, GROSOR = 0.07;
const bisagraY = ALTO_BASE / 2 + 0.09;
const bisagraZ = -FONDO / 2;

const tapa = new THREE.Group();
tapa.position.set(0, bisagraY, bisagraZ);
laptop.add(tapa);

const cuerpoTapa = new THREE.Mesh(new RoundedBoxGeometry(ANCHO, ALTO_TAPA, GROSOR, 6, 0.03), aluminio);
cuerpoTapa.position.y = ALTO_TAPA / 2;
cuerpoTapa.castShadow = true;
tapa.add(cuerpoTapa);

const zFrente = GROSOR / 2 + 0.0008;
const marco = new THREE.Mesh(new THREE.PlaneGeometry(3.08, 1.96), matMarco);
marco.position.set(0, ALTO_TAPA / 2, zFrente);
tapa.add(marco);

const pantalla = new THREE.Mesh(
  new THREE.PlaneGeometry(2.92, 1.825),
  new THREE.MeshBasicMaterial({ map: dibujarPantalla(), toneMapped: false })
);
pantalla.position.set(0, ALTO_TAPA / 2, zFrente + 0.0008);
tapa.add(pantalla);

// Reflejo de cristal sobre la pantalla (franja diagonal muy suave)
const reflejo = new THREE.Mesh(
  new THREE.PlaneGeometry(2.92, 1.825),
  new THREE.MeshBasicMaterial({ map: crearReflejo(), transparent: true, depthWrite: false, toneMapped: false })
);
reflejo.position.set(0, ALTO_TAPA / 2, zFrente + 0.0016);
tapa.add(reflejo);

// Cámara web con lucecita
const camWeb = new THREE.Mesh(new THREE.CircleGeometry(0.016, 20), new THREE.MeshBasicMaterial({ color: 0x0a0c12 }));
camWeb.position.set(0, ALTO_TAPA - 0.037, zFrente + 0.001);
tapa.add(camWeb);
const ledCam = new THREE.Mesh(new THREE.CircleGeometry(0.005, 12), new THREE.MeshBasicMaterial({ color: 0x35ff8a, toneMapped: false }));
ledCam.position.set(0.05, ALTO_TAPA - 0.037, zFrente + 0.001);
tapa.add(ledCam);

// La pantalla ilumina el teclado y la mesa con luz cian
const brilloPantalla = new THREE.PointLight(0x7fe8ff, 0, 6, 2);
brilloPantalla.position.set(0, 1.0, 0.8);
tapa.add(brilloPantalla);

const bisagra = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.055, 2.7, 24), aluminioOscuro);
bisagra.rotation.z = Math.PI / 2;
bisagra.position.set(0, bisagraY - 0.02, bisagraZ);
laptop.add(bisagra);

/* ---------- OBJETOS DE ESCRITORIO ---------- */
const sueloY = -ALTO_BASE / 2;

// Taza de café
const ceramica = new THREE.MeshStandardMaterial({ color: 0xf4f6ff, roughness: 0.22, metalness: 0 });
const taza = new THREE.Group();
const pared = new THREE.Mesh(new THREE.CylinderGeometry(0.29, 0.25, 0.52, 48, 1, true), ceramica);
pared.material.side = THREE.DoubleSide;
const fondoTaza = new THREE.Mesh(new THREE.CircleGeometry(0.25, 40), ceramica);
fondoTaza.rotation.x = Math.PI / 2;
fondoTaza.position.y = -0.26;
const cafe = new THREE.Mesh(new THREE.CircleGeometry(0.265, 40), new THREE.MeshStandardMaterial({ color: 0x3a2112, roughness: 0.15 }));
cafe.rotation.x = -Math.PI / 2;
cafe.position.y = 0.19;
const asa = new THREE.Mesh(new THREE.TorusGeometry(0.15, 0.035, 14, 28, Math.PI), ceramica);
asa.rotation.z = -Math.PI / 2;
asa.position.set(0.27, 0, 0);
taza.add(pared, fondoTaza, cafe, asa);
taza.position.set(2.15, sueloY + 0.26, 1.45);
taza.traverse(o => { if (o.isMesh) { o.castShadow = true; o.receiveShadow = true; } });
mundo.add(taza);

// Cuaderno con lápiz
const cuaderno = new THREE.Group();
const tapaCuaderno = new THREE.Mesh(new RoundedBoxGeometry(1.15, 0.07, 1.5, 3, 0.015), new THREE.MeshStandardMaterial({ color: 0xffc46b, roughness: 0.6 }));
const hojas = new THREE.Mesh(new THREE.BoxGeometry(1.08, 0.05, 1.42), new THREE.MeshStandardMaterial({ color: 0xfdfdf6, roughness: 0.9 }));
hojas.position.set(0.02, 0.012, 0);
const lapiz = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.03, 1.0, 6), new THREE.MeshStandardMaterial({ color: 0x2fd8d3, roughness: 0.4 }));
lapiz.rotation.z = Math.PI / 2;
lapiz.rotation.y = 0.5;
lapiz.position.set(0, 0.1, 0.1);
cuaderno.add(tapaCuaderno, hojas, lapiz);
cuaderno.position.set(-2.1, sueloY + 0.035, 1.7);
cuaderno.rotation.y = 0.45;
cuaderno.traverse(o => { if (o.isMesh) { o.castShadow = true; o.receiveShadow = true; } });
mundo.add(cuaderno);

// Suelo invisible que solo recibe sombra
const suelo = new THREE.Mesh(new THREE.PlaneGeometry(30, 30), new THREE.ShadowMaterial({ opacity: 0.35 }));
suelo.rotation.x = -Math.PI / 2;
suelo.position.y = sueloY;
suelo.receiveShadow = true;
mundo.add(suelo);

/* ---------- TEXTURAS DIBUJADAS CON CANVAS ---------- */
function dibujarPantalla() {
  const c = document.createElement('canvas');
  c.width = 1600; c.height = 1000;
  const g = c.getContext('2d');

  const fondo = g.createLinearGradient(0, 0, 1600, 1000);
  fondo.addColorStop(0, '#07106b');
  fondo.addColorStop(1, '#1d56d8');
  g.fillStyle = fondo;
  g.fillRect(0, 0, 1600, 1000);

  g.fillStyle = '#f4f6ff';
  g.font = '800 44px Poppins, "Segoe UI", sans-serif';
  g.fillText('IMPULSO DIGITAL', 80, 100);

  g.fillStyle = '#2fd8d3';
  g.font = '600 46px Poppins, "Segoe UI", sans-serif';
  g.fillText('Computación básica', 80, 250);

  g.fillStyle = '#ffffff';
  g.font = '800 150px Poppins, "Segoe UI", sans-serif';
  g.fillText('Nivel ' + nivelActual, 80, 420);

  g.fillStyle = '#ffc46b';
  g.font = '700 54px Poppins, "Segoe UI", sans-serif';
  g.fillText(progreso.puntos + ' pts · ' + rango, 80, 530);

  g.fillStyle = 'rgba(255,255,255,0.25)';
  rect(g, 80, 610, 720, 30, 15); g.fill();
  g.fillStyle = '#2fd8d3';
  rect(g, 80, 610, Math.max(30, 720 * porcentaje / 100), 30, 15); g.fill();

  g.fillStyle = '#2fd8d3';
  rect(g, 80, 720, 460, 100, 50); g.fill();
  g.fillStyle = '#06134d';
  g.font = '700 38px Poppins, "Segoe UI", sans-serif';
  g.fillText('CONTINUAR', 150, 785);

  const cx = 1190, cy = 500, r = 230;
  g.lineWidth = 64;
  g.strokeStyle = 'rgba(255,255,255,0.2)';
  g.beginPath(); g.arc(cx, cy, r, 0, Math.PI * 2); g.stroke();
  g.strokeStyle = '#2fd8d3';
  g.lineCap = 'round';
  if (porcentaje > 0) {
    g.beginPath();
    g.arc(cx, cy, r, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * porcentaje / 100);
    g.stroke();
  }
  g.fillStyle = '#ffffff';
  g.font = '800 110px Poppins, "Segoe UI", sans-serif';
  g.textAlign = 'center';
  g.fillText(porcentaje + '%', cx, cy + 38);
  g.textAlign = 'left';

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = renderer.capabilities.getMaxAnisotropy();
  return tex;
}

function crearReflejo() {
  const c = document.createElement('canvas');
  c.width = 512; c.height = 320;
  const g = c.getContext('2d');
  const grad = g.createLinearGradient(0, 0, 512, 320);
  grad.addColorStop(0.0, 'rgba(255,255,255,0.20)');
  grad.addColorStop(0.35, 'rgba(255,255,255,0.05)');
  grad.addColorStop(0.36, 'rgba(255,255,255,0)');
  grad.addColorStop(0.62, 'rgba(255,255,255,0)');
  grad.addColorStop(0.7, 'rgba(255,255,255,0.07)');
  grad.addColorStop(1.0, 'rgba(255,255,255,0)');
  g.fillStyle = grad;
  g.fillRect(0, 0, 512, 320);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function rect(g, x, y, w, h, r) {
  g.beginPath();
  g.moveTo(x + r, y);
  g.arcTo(x + w, y, x + w, y + h, r);
  g.arcTo(x + w, y + h, x, y + h, r);
  g.arcTo(x, y + h, x, y, r);
  g.arcTo(x, y, x + w, y, r);
  g.closePath();
}

// Cuando carga la fuente Poppins, se redibuja la pantalla
document.fonts?.ready.then(() => {
  pantalla.material.map = dibujarPantalla();
  pantalla.material.needsUpdate = true;
});

/* ---------- ANIMACIÓN ---------- */
const CERRADA = Math.PI / 2 - 0.02;
const ABIERTA = -0.22;
let apertura = reducirMovimiento ? 1 : 0;
let mx = 0, my = 0, mxS = 0, myS = 0;
const t0 = performance.now();

const suavizar = t => 1 - Math.pow(1 - t, 3);
const limitar = (v, a, b) => Math.min(b, Math.max(a, v));

window.addEventListener('pointermove', e => {
  mx = (e.clientX / innerWidth - 0.5) * 2;
  my = (e.clientY / innerHeight - 0.5) * 2;
});

function ajustar() {
  const w = contenedor.clientWidth, h = contenedor.clientHeight;
  renderer.setSize(w, h, false);
  camara.aspect = w / h;
  camara.updateProjectionMatrix();
  mundo.scale.setScalar(Math.min(1, camara.aspect * 0.9)); // se achica en pantallas angostas
}
window.addEventListener('resize', ajustar);
ajustar();

function animar(ahora) {
  if (!reducirMovimiento) apertura = suavizar(limitar((ahora - t0 - 500) / 2200, 0, 1));
  tapa.rotation.x = CERRADA + (ABIERTA - CERRADA) * apertura;

  // La luz de pantalla y de teclado se encienden al abrir
  brilloPantalla.intensity = 4.5 * apertura;
  luzTeclado.material.opacity = 0.55 * apertura;

  mxS += (mx - mxS) * 0.05;
  myS += (my - myS) * 0.05;
  const vaiven = reducirMovimiento ? 0 : Math.sin(ahora / 2600) * 0.05; // balanceo suave constante
  laptop.rotation.y = -0.45 + mxS * 0.25 + vaiven;
  laptop.rotation.x = myS * 0.05;

  renderer.render(escena, camara);
  requestAnimationFrame(animar);
}
requestAnimationFrame(animar);