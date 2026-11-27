// extras.js: agrega 3 preguntas nuevas por nivel y un dibujo en cada lección.
// Va DESPUÉS de data.js. No necesita carpeta de imágenes.
(function () {

  // ---------- Ayudas para dibujar ----------
  const F = (x, y, w, h, c, r = 4, s = '') => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${c}" ${s}/>`;
  const T = (x, y, t, z = 12, c = '#fff') => `<text x="${x}" y="${y}" text-anchor="middle" font-size="${z}" font-family="Arial" font-weight="700" fill="${c}">${t}</text>`;
  const S = b => `<svg viewBox="0 0 240 140" aria-hidden="true"><defs><linearGradient id="gb" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#0d2a6b"/><stop offset="1" stop-color="#1e6bff"/></linearGradient></defs><rect width="240" height="140" rx="16" fill="url(#gb)"/>${b}</svg>`;

  // ---------- Un dibujo por nivel ----------
  const ILUS = [
    // 1 Computadora
    S(F(50,12,100,66,'#1e6bff',6,'stroke="#fff" stroke-width="3"') + F(92,78,16,14,'#fff') + F(76,92,48,6,'#fff',3) +
      F(170,30,36,70,'#14213d',5,'stroke="#4fc3f7" stroke-width="3"') + '<circle cx="188" cy="46" r="5" fill="#4fc3f7"/>' +
      F(40,112,110,16,'#cfe3ff') + F(170,112,14,20,'#ffd76a',7) + T(100,50,'Monitor',11)),
    // 2 Mouse y teclado
    S(F(30,20,56,90,'#fff',28) + F(55,20,6,34,'#1e6bff',0) + F(50,36,16,20,'#4fc3f7',8) +
      [0,1,2].map(r => [0,1,2,3,4,5].map(c => F(110 + c * 20, 26 + r * 22, 16, 16, '#cfe3ff', 3)).join('')).join('') +
      F(120,96,76,14,'#cfe3ff',3)),
    // 3 Escritorio y ventanas
    S(F(30,14,180,90,'#fff',8) + F(30,14,180,18,'#1e6bff',8) +
      '<circle cx="196" cy="23" r="4" fill="#ff6b6b"/><circle cx="182" cy="23" r="4" fill="#ffd76a"/><circle cx="168" cy="23" r="4" fill="#2ecc71"/>' +
      F(44,44,120,8,'#cfe3ff') + F(44,60,90,8,'#cfe3ff') + F(44,76,140,8,'#cfe3ff') +
      F(0,116,240,24,'#0b1020',0) + F(8,122,12,12,'#4fc3f7',3) + F(30,122,20,12,'#1e6bff',3)),
    // 4 Archivos y carpetas
    S('<path d="M40 40h40l10 12h70a8 8 0 0 1 8 8v52a8 8 0 0 1-8 8H48a8 8 0 0 1-8-8z" fill="#ffd76a"/>' +
      F(60,66,80,40,'#fff') + T(100,92,'.docx',14,'#1e6bff') + F(176,50,34,44,'#fff',3) + T(193,76,'.jpg',10,'#1e6bff')),
    // 5 Guardar y apagar
    S('<path d="M70 20h80l20 20v80H70z" fill="#1e6bff" stroke="#fff" stroke-width="4"/>' +
      F(88,20,50,30,'#fff',2) + F(112,26,12,18,'#1e6bff',2) + F(86,76,78,40,'#cfe3ff') + T(125,102,'Ctrl + S',13,'#0b1020')),
    // 6 Inicio y búsqueda
    S(F(30,40,180,34,'#fff',17) + '<circle cx="52" cy="57" r="9" fill="none" stroke="#1e6bff" stroke-width="4"/><line x1="59" y1="64" x2="67" y2="72" stroke="#1e6bff" stroke-width="4" stroke-linecap="round"/>' +
      T(130,62,'Buscar...',13,'#6b7a99') + F(30,92,16,16,'#4fc3f7',2) + F(49,92,16,16,'#4fc3f7',2) + F(30,111,16,16,'#4fc3f7',2) + F(49,111,16,16,'#4fc3f7',2)),
    // 7 Configuración
    S('<circle cx="120" cy="70" r="40" fill="none" stroke="#fff" stroke-width="14" stroke-dasharray="12 9.8"/><circle cx="120" cy="70" r="30" fill="#4fc3f7"/><circle cx="120" cy="70" r="12" fill="#0d2a6b"/>'),
    // 8 Explorador de archivos
    S(F(24,12,192,110,'#fff',8) + F(24,12,192,18,'#4fc3f7',8) +
      [0,1,2].map(r => F(40,40 + r * 26,22,16,'#ffd76a',3) + F(70,44 + r * 26,120,8,'#cfe3ff')).join('')),
    // 9 Atajos de teclado
    S(F(30,40,60,50,'#fff',8) + T(60,72,'Ctrl',16,'#0b1020') + T(104,72,'+',22) +
      F(118,40,50,50,'#fff',8) + T(143,72,'C',20,'#0b1020') + T(120,118,'Copiar',13,'#cfe3ff')),
    // 10 Capturas
    S(F(30,16,180,108,'#14213d',8) +
      '<rect x="70" y="40" width="110" height="60" fill="rgba(79,195,247,.25)" stroke="#4fc3f7" stroke-width="3" stroke-dasharray="8 6"/>' +
      '<circle cx="70" cy="40" r="5" fill="#fff"/><circle cx="180" cy="40" r="5" fill="#fff"/><circle cx="70" cy="100" r="5" fill="#fff"/><circle cx="180" cy="100" r="5" fill="#fff"/>' +
      T(125,74,'Windows + Shift + S',9)),
    // 11 Navegador web
    S(F(24,14,192,112,'#fff',8) + F(24,14,192,22,'#cfe3ff',8) + F(34,18,50,14,'#fff') + F(34,42,172,16,'#eaf1ff',8) +
      T(120,54,'www.ejemplo.com',10,'#1e6bff') + F(34,70,172,10,'#cfe3ff',5) + F(34,88,120,10,'#cfe3ff',5)),
    // 12 Buscar en internet
    S(T(120,36,'Buscador',18) + F(30,48,180,26,'#fff',13) +
      '<circle cx="48" cy="61" r="6" fill="none" stroke="#1e6bff" stroke-width="3"/><line x1="52" y1="66" x2="58" y2="72" stroke="#1e6bff" stroke-width="3" stroke-linecap="round"/>' +
      T(120,66,'receta arepas',11,'#6b7a99') + F(30,90,150,8,'#cfe3ff') + F(30,106,110,8,'#cfe3ff') + F(30,122,130,8,'#cfe3ff')),
    // 13 Correo electrónico
    S(F(30,30,100,70,'#fff',8) + '<path d="M30 38l50 36 50-36" fill="none" stroke="#1e6bff" stroke-width="4"/>' +
      F(150,30,70,14,'#4fc3f7',3) + T(185,41,'Para',9,'#0b1020') + F(150,50,70,14,'#cfe3ff',3) + T(185,61,'Asunto',9,'#0b1020') +
      F(150,70,70,30,'#fff',3) + T(120,126,'usuario@correo.com',11,'#cfe3ff')),
    // 14 Contraseñas
    S('<path d="M92 62V46a28 28 0 0 1 56 0v16" fill="none" stroke="#fff" stroke-width="10"/>' +
      F(80,60,80,56,'#ffd76a',10) + '<circle cx="120" cy="84" r="8" fill="#0b1020"/>' + F(117,88,6,14,'#0b1020',3) + T(120,134,'● ● ● ● ● ● ● ●',12,'#4fc3f7')),
    // 15 Respaldo y nube
    S('<path d="M70 100a28 28 0 0 1 4-56 38 38 0 0 1 74-6 30 30 0 0 1 8 62z" fill="#fff"/>' +
      '<path d="M120 88V58M106 70l14-14 14 14" fill="none" stroke="#1e6bff" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>' +
      T(120,128,'Google Drive · OneDrive',11,'#cfe3ff'))
  ];

  // ---------- 3 preguntas nuevas por nivel: [pregunta, opciones, correcta] ----------
  const NUEVAS = [
    [["¿Cuál de estos es hardware?", ["Word", "El teclado", "Chrome"], 1],
     ["¿Qué puede pasar si apagas la computadora de golpe?", ["Puedes perder archivos", "Se actualiza", "Va más rápido"], 0],
     ["El monitor es un dispositivo de…", ["Salida", "Entrada", "Respaldo"], 0]],
    [["¿Qué tecla escribe en mayúscula?", ["Shift", "Espacio", "Retroceso"], 0],
     ["¿Qué hace el doble clic?", ["Copia", "Abre un archivo o programa", "Apaga el equipo"], 1],
     ["¿Qué atajo copia?", ["Ctrl + V", "Ctrl + Z", "Ctrl + C"], 2]],
    [["¿Qué tres botones tiene una ventana?", ["Minimizar, maximizar y cerrar", "Copiar, pegar y cortar", "Guardar, abrir y borrar"], 0],
     ["¿Qué es el escritorio?", ["Un tipo de teclado", "La pantalla principal con iconos", "Un archivo"], 1],
     ["Si minimizas una ventana, el programa…", ["Se cierra", "Se borra", "Sigue abierto en la barra de tareas"], 2]],
    [["¿Qué es un archivo?", ["Un grupo de carpetas", "Un documento, foto o canción guardado", "Un programa de internet"], 1],
     ["¿Qué extensión es de un PDF?", [".pdf", ".png", ".exe"], 0],
     ["Para ordenar las fotos de un viaje conviene…", ["Dejarlas sueltas", "Crear una carpeta con el nombre del viaje", "Borrarlas"], 1]],
    [["¿Qué atajo guarda tu trabajo?", ["Ctrl + P", "Ctrl + S", "Ctrl + X"], 1],
     ["¿Qué haces antes de apagar la computadora?", ["Cerrar tus programas", "Desconectar el cable", "Mover el monitor"], 0],
     ["Suspender sirve para…", ["Borrar archivos", "Dejar el equipo en reposo y volver rápido", "Cambiar de usuario para siempre"], 1]],
    [["¿Qué abre la tecla con el logo de Windows?", ["El menú Inicio", "La Papelera", "El monitor"], 0],
     ["Quieres encontrar un documento. ¿Qué haces?", ["Reinicias", "Cambias el fondo", "Escribes su nombre en la búsqueda"], 2],
     ["Desde el menú Inicio también puedes…", ["Apagar o reiniciar el equipo", "Mover el teclado", "Subir el brillo del monitor físico"], 0]],
    [["¿Qué icono muestra la conexión a internet?", ["El de red", "El de la papelera", "El de carpeta"], 0],
     ["¿Dónde cambias el volumen?", ["En el CPU", "En el icono de sonido de la barra de tareas", "En el escritorio"], 1],
     ["Para ver las opciones de pantalla y sonido abres…", ["Configuración", "Paint", "La Papelera"], 0]],
    [["¿Qué atajo copia un archivo?", ["Ctrl + C", "Alt + F4", "Ctrl + P"], 0],
     ["¿Qué haces para mover un archivo a otra carpeta?", ["Reiniciar", "Cortar y pegar", "Cambiar la extensión"], 1],
     ["¿Qué carpeta guarda lo que descargas de internet?", ["Descargas", "Música", "Papelera"], 0]],
    [["¿Qué atajo selecciona todo?", ["Ctrl + L", "Alt + Z", "Ctrl + A"], 2],
     ["¿Qué hace Windows + D?", ["Muestra el escritorio", "Apaga el equipo", "Abre el correo"], 0],
     ["¿Qué atajo corta?", ["Ctrl + V", "Ctrl + X", "Ctrl + S"], 1]],
    [["¿Con qué tecla capturas toda la pantalla?", ["Impr Pant", "Esc", "Tab"], 0],
     ["¿Qué atajo abre el recorte de pantalla?", ["Alt + R", "Windows + Shift + S", "Ctrl + Alt + A"], 1],
     ["¿Para qué sirve el historial del portapapeles?", ["Ver tus contraseñas", "Apagar el equipo", "Ver y elegir lo último que copiaste"], 2]],
    [["¿Qué es Edge?", ["Un navegador", "Un teclado", "Un archivo"], 0],
     ["¿Qué atajo cierra la pestaña actual?", ["Ctrl + T", "Ctrl + W", "Ctrl + D"], 1],
     ["Una dirección web segura empieza normalmente con…", ["@usuario", "https://", "123"], 1]],
    [["¿Cuál es un buscador?", ["Paint", "Google", "Word"], 1],
     ["Si buscas un manual, agregas la palabra…", ["pdf", "clave", "apagar"], 0],
     ["Antes de creer una noticia debes…", ["Compartirla rápido", "Borrarla", "Verificarla en fuentes confiables"], 2]],
    [["¿Para qué sirve CC en un correo?", ["Enviar copia a otra persona", "Borrar el correo", "Cambiar la clave"], 0],
     ["¿Cuál es una dirección de correo válida?", ["maria.correo.com", "maria@correo.com", "@maria correo"], 1],
     ["Recibes un archivo de un desconocido. ¿Qué haces?", ["Lo abres de inmediato", "Desconfías y no lo abres", "Lo reenvías"], 1]],
    [["¿Qué debe tener una clave fuerte?", ["Letras, números y símbolos", "Solo tu nombre", "Solo números"], 0],
     ["Alguien te pide el código que llegó a tu teléfono. ¿Qué haces?", ["Se lo das", "No lo compartes", "Lo publicas"], 1],
     ["¿Qué señal tiene un mensaje de phishing?", ["Urgencia y pide tus datos", "Saluda y no pide nada", "Viene de un amigo cercano"], 0]],
    [["¿Qué es un respaldo?", ["Una copia de tus archivos", "Un virus", "Un programa de dibujo"], 0],
     ["¿Dónde puedes guardar una copia?", ["Solo en el monitor", "En un disco externo o en la nube", "En el mouse"], 1],
     ["Si pierdes tu computadora, ¿qué te salva?", ["Tener muchas ventanas abiertas", "Tener el fondo bonito", "Tener tus archivos en la nube"], 2]]
  ];

  // Agrega las preguntas (solo si el nivel todavía tiene las 3 originales)
  window.CURSOS[0].niveles.forEach((nivel, i) => {
    if (nivel.preguntas.length <= 3 && NUEVAS[i]) {
      NUEVAS[i].forEach(([pregunta, opciones, correcta]) => nivel.preguntas.push({ pregunta, opciones, correcta }));
    }
  });

  // Muestra el dibujo arriba de cada lección
  const numNivel = parseInt(new URLSearchParams(location.search).get('nivel'), 10);
  const globoEl = document.getElementById('globo');
   if (globoEl && ILUS[numNivel - 1] && window.CURSO_ID === 'computacion') {
    const estilo = document.createElement('style');
    estilo.textContent = '.ilus{max-width:260px;margin:0 auto 12px}.ilus svg{width:100%;height:auto;display:block}';
    document.head.appendChild(estilo);
    new MutationObserver(() => {
      const etiqueta = globoEl.querySelector('.etiqueta-lec');
      if (!etiqueta || etiqueta.textContent !== 'Aprende' || globoEl.querySelector('.ilus')) return;
      globoEl.insertAdjacentHTML('afterbegin', '<div class="ilus">' + ILUS[numNivel - 1] + '</div>');
    }).observe(globoEl, { childList: true });
  }
})();