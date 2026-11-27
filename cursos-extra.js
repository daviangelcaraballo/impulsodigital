// cursos-extra.js: abre los 3 cursos nuevos y separa el progreso de cada curso.
// Va DESPUÉS de data.js. En los niveles, la respuesta correcta se escribe primero
// y la lección las mezcla sola, así que no se nota.
(function () {
  const P = (p, a, b, c, w = '') => [p, [a, b, c], 0, w];   // pregunta: correcta, mala, mala

  // ---------- Qué curso se está usando ----------
  let id = new URLSearchParams(location.search).get('curso') || sessionStorage.getItem('cursoActual') || 'computacion';
  if (!window.CURSOS.some(c => c.id === id)) id = 'computacion';
  sessionStorage.setItem('cursoActual', id);
  window.CURSO_ID = id;
  // Cada curso guarda su avance aparte (solo en la ruta y en las lecciones)
  if (id !== 'computacion' && /aprender|leccion/.test(location.pathname)) {
    window.Progreso.clave = 'impulsoDigitalProgreso_' + id;
  }

  const abrir = (cid, desc, niveles) => {
    const c = window.CURSOS.find(x => x.id === cid);
    c.disponible = true; c.descripcion = desc; c.niveles = niveles;
  };

  // ---------- INTERNET Y CORREO ----------
  const M1 = 'Internet y correo';
  abrir('internet', 'Navega con seguridad y crea tu primer correo. 4 niveles.', [
    nivel(M1, '🌐', 'Qué es internet', [
      ['¿Qué es internet?', 'Es una red mundial que conecta computadores y celulares. Permite buscar información, ver videos y comunicarte.'],
      ['Cómo te conectas', 'Con Wi-Fi o con un cable de red. Necesitas un módem o router que reciba la señal de tu proveedor.'],
      ['Para qué sirve', 'Estudiar, trabajar, hacer trámites, hablar con la familia y comprar. Usa siempre páginas confiables.']
    ], [
      P('¿Qué es internet?', 'Una red mundial que conecta dispositivos', 'Un programa de dibujo', 'Un tipo de monitor', 'Internet conecta millones de dispositivos.'),
      P('¿Qué equipo reparte la señal Wi-Fi?', 'El router', 'El teclado', 'El mouse', 'El router reparte la señal de internet.'),
      P('¿Cómo te puedes conectar a internet?', 'Con Wi-Fi o cable de red', 'Solo con USB', 'Solo con el mouse'),
      P('Una página promete premios si das tus datos. ¿Qué haces?', 'La cierras y desconfías', 'Das tus datos', 'La compartes', 'Pedir datos a cambio de premios es señal de estafa.')
    ]),
    nivel(M1, '🧭', 'Navegar con seguridad', [
      ['Páginas seguras', 'Fíjate en el candado y en que la dirección empiece con https://. Indica que la conexión va cifrada.'],
      ['Descargas con cuidado', 'Descarga programas solo de sitios oficiales. Un archivo de un desconocido puede traer virus.'],
      ['Ventanas emergentes', 'Si una ventana dice que tu equipo está infectado, ciérrala sin hacer clic en sus botones.']
    ], [
      P('¿Con qué empieza una dirección web segura?', 'https://', 'http://', '123'),
      P('¿Dónde conviene descargar programas?', 'De sitios oficiales', 'De cualquier anuncio', 'De mensajes de desconocidos'),
      P('Una ventana dice que tu PC tiene un virus y pide un clic. ¿Qué haces?', 'La cierras sin tocar sus botones', 'Haces clic', 'Pagas lo que pide', 'Suelen ser engaños.'),
      P('¿Qué indica el candado junto a la dirección?', 'Que la conexión va cifrada', 'Que la página es gratis', 'Que tiene virus')
    ]),
    nivel(M1, '✉️', 'Crear tu correo', [
      ['Elegir un proveedor', 'Gmail, Outlook y Yahoo ofrecen correo gratis. Entra a su página y busca Crear cuenta.'],
      ['Datos del registro', 'Elige un nombre de usuario sencillo y profesional, y una contraseña fuerte. Guárdala en un lugar seguro.'],
      ['Recuperación', 'Agrega un teléfono o un correo de recuperación. Sirve para volver a entrar si olvidas la clave.']
    ], [
      P('¿Cuál es un proveedor de correo gratis?', 'Gmail', 'Paint', 'Excel'),
      P('¿Qué nombre de usuario conviene?', 'Sencillo y profesional', 'Uno que lleve tu clave', 'Uno larguísimo y raro'),
      P('¿Para qué sirve el correo de recuperación?', 'Para volver a entrar si olvidas la clave', 'Para enviar spam', 'Para borrar tu cuenta'),
      P('¿A quién NO le das nunca tu clave?', 'A un desconocido que te la pide', 'A nadie más en la página oficial', 'A tu propio correo al iniciar sesión')
    ]),
    nivel(M1, '📎', 'Enviar y organizar', [
      ['Escribir un correo', 'Pulsa Redactar, escribe el destinatario en Para, un asunto claro y el mensaje. Luego pulsa Enviar.'],
      ['Adjuntar archivos', 'Usa el icono del clip para adjuntar documentos o fotos. Revisa que el archivo correcto esté adjunto.'],
      ['Bandeja y spam', 'Los correos nuevos llegan a la bandeja de entrada. Los sospechosos van a Spam: no abras sus enlaces.']
    ], [
      P('¿Qué botón crea un mensaje nuevo?', 'Redactar', 'Eliminar', 'Spam'),
      P('¿Qué icono adjunta un archivo?', 'Un clip', 'Una lupa', 'Un candado'),
      P('¿Dónde llegan los correos nuevos?', 'A la bandeja de entrada', 'A la papelera', 'Al escritorio'),
      P('Un correo de Spam te pide dinero. ¿Qué haces?', 'No lo abres ni respondes', 'Abres el enlace', 'Lo reenvías a todos')
    ])
  ]);

  // ---------- WORD Y OFICINA ----------
  const M2 = 'Herramientas de oficina';
  abrir('oficina', 'Escribe documentos, hojas de cálculo y presentaciones. 4 niveles.', [
    nivel(M2, '📝', 'Conoce Word', [
      ['¿Qué es Word?', 'Es un procesador de texto para escribir cartas, trabajos y currículos. Sus documentos terminan en .docx.'],
      ['La cinta de opciones', 'Arriba están las pestañas Inicio, Insertar y Diseño. En Inicio encuentras el tipo de letra, el tamaño y la alineación.'],
      ['Guardar tu documento', 'Usa Archivo > Guardar o el icono del disquete. Elige la carpeta y ponle un nombre claro.']
    ], [
      P('¿Qué extensión tienen los documentos de Word?', '.docx', '.mp3', '.jpg'),
      P('¿En qué pestaña está el tipo de letra?', 'Inicio', 'Ayuda', 'Vista'),
      P('¿Qué icono sirve para guardar?', 'Un disquete', 'Una lupa', 'Un candado'),
      P('Terminaste tu trabajo. ¿Qué haces antes de cerrar?', 'Lo guardas con un nombre claro', 'Cierras sin guardar', 'Apagas el monitor')
    ]),
    nivel(M2, '🔤', 'Dar formato', [
      ['Negrita, cursiva y subrayado', 'Selecciona el texto y pulsa N (negrita), K (cursiva) o S (subrayado) en la pestaña Inicio. Sirven para resaltar ideas.'],
      ['Tipo y tamaño de letra', 'Elige una letra clara, como Calibri o Arial, de tamaño 11 o 12 para el cuerpo. Los títulos pueden ser más grandes.'],
      ['Alinear y espaciar', 'Puedes alinear a la izquierda, al centro, a la derecha o justificar. El interlineado separa las líneas para leer mejor.']
    ], [
      P('¿Qué hace la negrita?', 'Resalta el texto en grueso', 'Borra el texto', 'Apaga el monitor'),
      P('Para un trabajo escolar conviene…', 'Arial 12', 'Una letra decorativa de tamaño 30', 'Letra de tamaño 4'),
      P('¿Qué alineación centra un título?', 'Centrar', 'Derecha', 'Justificar'),
      P('Para dar formato, primero…', 'Seleccionas el texto', 'Apagas el equipo', 'Cierras Word')
    ]),
    nivel(M2, '🖼️', 'Insertar y ordenar', [
      ['Insertar imágenes', 'En la pestaña Insertar elige Imágenes y busca la foto en tu equipo. Cambia su tamaño arrastrando las esquinas.'],
      ['Tablas y listas', 'Insertar > Tabla crea filas y columnas. Las listas con viñetas o números ordenan las ideas.'],
      ['Revisar la ortografía', 'Word subraya en rojo las palabras con posible error. Haz clic derecho para ver sugerencias.']
    ], [
      P('¿En qué pestaña insertas una imagen?', 'Insertar', 'Revisar', 'Ayuda'),
      P('¿Para qué sirve una tabla?', 'Para organizar datos en filas y columnas', 'Para apagar Word', 'Para cambiar el escritorio'),
      P('¿Qué indica el subrayado rojo?', 'Un posible error de ortografía', 'Que el archivo se guardó', 'Que hay un virus'),
      P('¿Cómo cambias el tamaño de una imagen?', 'Arrastrando sus esquinas', 'Reiniciando', 'Cambiando la extensión')
    ]),
    nivel(M2, '📊', 'Excel y PowerPoint', [
      ['Excel', 'Es una hoja de cálculo: ordena números en filas y columnas y hace cálculos con fórmulas.'],
      ['Fórmulas básicas', 'Una fórmula empieza con =. Por ejemplo, =SUMA(A1:A5) suma las celdas de A1 a A5.'],
      ['PowerPoint', 'Sirve para hacer presentaciones con diapositivas. Usa poco texto, letras grandes e imágenes claras.']
    ], [
      P('¿Qué programa sirve para hojas de cálculo?', 'Excel', 'Paint', 'Edge'),
      P('¿Con qué símbolo empieza una fórmula?', '=', '@', '#'),
      P('¿Qué hace =SUMA(A1:A5)?', 'Suma las celdas de A1 a A5', 'Borra la columna A', 'Cuenta letras'),
      P('Una buena diapositiva tiene…', 'Poco texto y letras grandes', 'Un párrafo larguísimo', 'Letras diminutas')
    ])
  ]);

  // ---------- SEGURIDAD DIGITAL ----------
  const M3 = 'Seguridad digital';
  abrir('seguridad', 'Protege tus cuentas, contraseñas y datos personales. 4 niveles.', [
    nivel(M3, '🔑', 'Cuentas y claves', [
      ['Una clave para cada cuenta', 'Si repites la clave y una cuenta se filtra, pueden entrar a todas. Usa claves distintas.'],
      ['Gestores de contraseñas', 'Un gestor guarda tus claves de forma segura y solo recuerdas una clave maestra.'],
      ['Cambia tus claves', 'Cámbialas si sospechas un acceso extraño o si una página donde tienes cuenta sufrió una filtración.']
    ], [
      P('¿Es seguro repetir la misma clave en todo?', 'No', 'Sí', 'Solo en el correo'),
      P('¿Para qué sirve un gestor de contraseñas?', 'Para guardar tus claves de forma segura', 'Para descargar música', 'Para acelerar internet'),
      P('Una página donde tienes cuenta sufrió una filtración. ¿Qué haces?', 'Cambias tu clave', 'No haces nada', 'Compartes tu clave'),
      P('¿Dónde NO debes guardar tus claves?', 'En una nota pegada al monitor', 'En un gestor seguro', 'En tu memoria')
    ]),
    nivel(M3, '📱', 'Protege tu celular', [
      ['Bloqueo de pantalla', 'Activa un PIN, patrón o huella. Si pierdes el celular, nadie entra fácil a tus datos.'],
      ['Actualizaciones', 'Las actualizaciones corrigen fallos de seguridad. Instálalas cuando el sistema te las ofrezca.'],
      ['Permisos de las apps', 'Una linterna no necesita tus contactos. Revisa los permisos y quita los que no tengan sentido.']
    ], [
      P('¿Para qué sirve el bloqueo de pantalla?', 'Para que otros no entren a tu celular', 'Para gastar batería', 'Para cambiar el fondo'),
      P('¿Por qué instalar actualizaciones?', 'Corrigen fallos de seguridad', 'Borran tus fotos', 'Cambian tu número'),
      P('Una app de linterna pide tus contactos. ¿Qué haces?', 'Niegas el permiso', 'Aceptas todo', 'La compartes'),
      P('Si pierdes el celular, ¿qué te protege?', 'Un bloqueo con PIN o huella', 'El brillo alto', 'El fondo de pantalla')
    ]),
    nivel(M3, '🎭', 'Estafas y engaños', [
      ['Ingeniería social', 'Los estafadores fingen ser tu banco, un familiar o una empresa. Crean urgencia para que actúes sin pensar.'],
      ['Señales de alerta', 'Errores de escritura, enlaces raros, premios inesperados y pedidos de dinero o de claves.'],
      ['Qué hacer', 'No hagas clic, no des datos y verifica por un canal oficial, llamando al número real de la empresa.']
    ], [
      P('¿Qué buscan los estafadores con la urgencia?', 'Que actúes sin pensar', 'Que descanses', 'Que apagues el equipo'),
      P('¿Cuál es una señal de alerta?', 'Un premio que no pediste', 'Un aviso en la app oficial de tu banco', 'Un correo que esperabas'),
      P('Alguien dice ser tu banco y te escribe. ¿Qué haces?', 'Llamas al número oficial del banco', 'Das tu clave', 'Haces clic en el enlace'),
      P('¿Compartes los códigos que llegan a tu teléfono?', 'Nunca', 'Con quien los pida', 'Siempre')
    ]),
    nivel(M3, '🧬', 'Privacidad y redes', [
      ['Datos personales', 'Tu documento de identidad, dirección, teléfono y claves son privados. No los publiques ni los des a desconocidos.'],
      ['Configurar la privacidad', 'En tus redes elige quién ve tus publicaciones, por ejemplo solo tus amigos. Revisa esa opción de vez en cuando.'],
      ['Piensa antes de publicar', 'Lo que subes a internet puede quedarse allí mucho tiempo. Evita mostrar tu ubicación en tiempo real.']
    ], [
      P('¿Cuál es un dato privado?', 'Tu documento de identidad', 'El clima de hoy', 'El nombre de una ciudad'),
      P('¿Qué configuración conviene en tus redes?', 'Que solo tus amigos vean lo que publicas', 'Mostrar todo a todos', 'Publicar tu dirección'),
      P('Subes una foto de tu casa con la ubicación activada. ¿Qué riesgo hay?', 'Que sepan dónde vives', 'Que se borre', 'Que gaste espacio'),
      P('Antes de publicar, ¿qué haces?', 'Piensas si es algo privado', 'Nada', 'Borras tus claves')
    ])
  ]);
})();