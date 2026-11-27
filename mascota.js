// ============================================================
// mascota.js — "Impu", el robot 3D de Impulso Digital (Three.js)
// Uso:  const impu = crearMascota(canvas);  impu.estado('feliz');
// Estados: 'reposo', 'feliz', 'triste', 'celebrar'
// ============================================================
import * as THREE from 'three';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';

export function crearMascota(canvas) {
  const reducir = matchMedia('(prefers-reduced-motion: reduce)').matches;

  // ----- Renderizador y cámara -----
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
  renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.1;

  const escena = new THREE.Scene();
  const pmrem = new THREE.PMREMGenerator(renderer);
  const entorno = pmrem.fromScene(new RoomEnvironment(), 0.04);
  escena.environment = entorno.texture;

  const camara = new THREE.PerspectiveCamera(32, 1, 0.1, 50);
  camara.position.set(0, 0.7, 7);
  camara.lookAt(0, 0.05, 0);

  const sol = new THREE.DirectionalLight(0xffffff, 1.4);
  sol.position.set(2, 4, 5);
  escena.add(sol);
  const borde = new THREE.DirectionalLight(0x2fd8d3, 1.1);
  borde.position.set(-3, 2, -3);
  escena.add(borde);

  // ----- Materiales -----
  const blanco = new THREE.MeshStandardMaterial({ color: 0xeaf1ff, roughness: 0.28, metalness: 0.15 });
  const visorMat = new THREE.MeshStandardMaterial({ color: 0x0a1350, roughness: 0.12, metalness: 0.7 });
  const azulMat = new THREE.MeshStandardMaterial({ color: 0x2f5bff, roughness: 0.3, metalness: 0.25 });
  const cianMat = new THREE.MeshStandardMaterial({ color: 0x2fd8d3, roughness: 0.25, metalness: 0.6 });
  const grisMat = new THREE.MeshStandardMaterial({ color: 0x39406b, roughness: 0.4, metalness: 0.7 });
  const brillo = new THREE.MeshBasicMaterial({ color: 0x7ff7ff, toneMapped: false });
  const ambar = new THREE.MeshBasicMaterial({ color: 0xffc46b, toneMapped: false });

  // ----- Robot -----
  const robot = new THREE.Group();
  escena.add(robot);

  const cabeza = new THREE.Group();
  cabeza.position.y = 0.35;
  robot.add(cabeza);

  cabeza.add(new THREE.Mesh(new RoundedBoxGeometry(1.5, 1.2, 1.2, 6, 0.35), blanco));

  const visor = new THREE.Mesh(new RoundedBoxGeometry(1.2, 0.78, 0.12, 4, 0.26), visorMat);
  visor.position.z = 0.56;
  cabeza.add(visor);

  const geoOjo = new THREE.CapsuleGeometry(0.085, 0.15, 4, 12);
  const ojoI = new THREE.Mesh(geoOjo, brillo);
  const ojoD = new THREE.Mesh(geoOjo, brillo);
  ojoI.position.set(-0.27, 0.07, 0.63);
  ojoD.position.set(0.27, 0.07, 0.63);
  cabeza.add(ojoI, ojoD);

  const boca = new THREE.Mesh(new THREE.TorusGeometry(0.13, 0.026, 8, 24, Math.PI), brillo);
  boca.position.set(0, -0.06, 0.63);
  boca.rotation.z = Math.PI;                      // sonrisa
  cabeza.add(boca);

  const antena = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.035, 0.32, 12), grisMat);
  antena.position.y = 0.76;
  const bola = new THREE.Mesh(new THREE.SphereGeometry(0.1, 20, 20), ambar);
  bola.position.y = 0.96;
  cabeza.add(antena, bola);

  [-1, 1].forEach(lado => {
    const oreja = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.22, 0.16, 28), cianMat);
    oreja.rotation.z = Math.PI / 2;
    oreja.position.x = lado * 0.82;
    cabeza.add(oreja);
  });

  const cuello = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.18, 0.3, 16), grisMat);
  cuello.position.y = -0.3;
  const cuerpo = new THREE.Mesh(new RoundedBoxGeometry(0.95, 0.75, 0.75, 5, 0.26), azulMat);
  cuerpo.position.y = -0.72;
  const pecho = new THREE.Mesh(new THREE.CircleGeometry(0.12, 24), brillo);
  pecho.position.set(0, -0.7, 0.38);
  robot.add(cuello, cuerpo, pecho);

  const brazoI = new THREE.Mesh(new THREE.SphereGeometry(0.17, 20, 20), blanco);
  const brazoD = new THREE.Mesh(new THREE.SphereGeometry(0.17, 20, 20), blanco);
  brazoI.position.set(-0.64, -0.72, 0);
  brazoD.position.set(0.64, -0.72, 0);
  robot.add(brazoI, brazoD);

  // Sombra suave en el suelo
  const cs = document.createElement('canvas');
  cs.width = cs.height = 128;
  const gs = cs.getContext('2d');
  const rad = gs.createRadialGradient(64, 64, 0, 64, 64, 64);
  rad.addColorStop(0, 'rgba(0,0,20,0.55)');
  rad.addColorStop(1, 'rgba(0,0,20,0)');
  gs.fillStyle = rad;
  gs.fillRect(0, 0, 128, 128);
  const sombra = new THREE.Mesh(
    new THREE.PlaneGeometry(2.2, 1.2),
    new THREE.MeshBasicMaterial({ map: new THREE.CanvasTexture(cs), transparent: true, depthWrite: false })
  );
  sombra.rotation.x = -Math.PI / 2;
  sombra.position.y = -1.12;
  escena.add(sombra);

  // ----- Estados y animación -----
  let est = 'reposo', inicioEst = 0, volver = null;
  let mx = 0, my = 0, vivo = true;
  let proxParpadeo = 1500, finParpadeo = 0, tam = { w: 0, h: 0 };

  function alMover(e) {
    mx = (e.clientX / innerWidth - 0.5) * 2;
    my = (e.clientY / innerHeight - 0.5) * 2;
  }
  addEventListener('pointermove', alMover);

  function estado(nombre) {
    est = nombre;
    inicioEst = performance.now();
    clearTimeout(volver);
    if (nombre === 'feliz' || nombre === 'triste') volver = setTimeout(() => { est = 'reposo'; }, 1600);
  }

  function bucle(ahora) {
    if (!vivo) return;
    requestAnimationFrame(bucle);

    // Ajusta el tamaño al del contenedor
    const w = canvas.clientWidth, h = canvas.clientHeight;
    if (w && h && (w !== tam.w || h !== tam.h)) {
      renderer.setSize(w, h, false);
      camara.aspect = w / h;
      camara.updateProjectionMatrix();
      tam = { w, h };
    }
    if (!w || !h) return;

    const t = ahora / 1000, k = (ahora - inicioEst) / 1000;
    let salto = 0, escOjo = 1, bocaZ = Math.PI, brazoY = -0.72, girarCabeza = 0, giroCuerpo = 0;

    if (est === 'feliz') {
      salto = Math.max(0, Math.sin(k * 8)) * 0.5 * Math.max(0, 1 - k / 1.4);
      escOjo = 0.35; brazoY = -0.4;
    } else if (est === 'triste') {
      girarCabeza = Math.sin(k * 22) * 0.3 * Math.max(0, 1 - k / 1.1);   // mueve la cabeza diciendo "no"
      escOjo = 0.7; bocaZ = 0; brazoY = -0.95;
    } else if (est === 'celebrar') {
      salto = Math.abs(Math.sin(t * 5)) * 0.45;
      giroCuerpo = Math.sin(t * 2) * 0.6;
      escOjo = 0.35; brazoY = -0.35 + Math.sin(t * 10) * 0.08;
    } else {
      if (ahora > proxParpadeo) { finParpadeo = ahora + 130; proxParpadeo = ahora + 2500 + Math.random() * 2500; }
      if (ahora < finParpadeo) escOjo = 0.1;                              // parpadeo
    }

    const flota = reducir ? 0 : Math.sin(t * 2) * 0.04;
    robot.position.y = flota + salto;
    robot.rotation.y += (giroCuerpo - robot.rotation.y) * 0.15;

    ojoI.scale.y += (escOjo - ojoI.scale.y) * 0.35;
    ojoD.scale.y = ojoI.scale.y;
    boca.rotation.z += (bocaZ - boca.rotation.z) * 0.2;
    brazoI.position.y += (brazoY - brazoI.position.y) * 0.2;
    brazoD.position.y = brazoI.position.y;

    // La cabeza sigue al mouse
    cabeza.rotation.y += ((reducir ? 0 : mx * 0.4) + girarCabeza - cabeza.rotation.y) * 0.12;
    cabeza.rotation.x += ((reducir ? 0 : my * 0.2) - cabeza.rotation.x) * 0.12;
    bola.position.y = 0.96 + (reducir ? 0 : Math.sin(t * 4) * 0.03);

    const e = 1 - salto * 0.6;
    sombra.scale.set(e, e, e);

    renderer.render(escena, camara);
  }
  requestAnimationFrame(bucle);

  return {
    estado,
    destruir() {
      vivo = false;
      clearTimeout(volver);
      removeEventListener('pointermove', alMover);
      entorno.dispose();
      renderer.dispose();
    }
  };
}