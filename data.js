// ============================================================
// data.js — cursos, niveles, preguntas y progreso
// ============================================================

function visualPregunta(texto) {
  const t = texto.toLowerCase();

  if (t.includes("monitor") || t.includes("muestra la imagen")) return "🖥️";
  if (t.includes("software") || t.includes("programa")) return "💻📱";
  if (t.includes("encendido") || t.includes("apaga bien")) return "⏻";
  if (t.includes("procesa la información") || t.includes("cpu")) return "🖥️⚙️";
  if (t.includes("mouse") && t.includes("teclado")) return "⌨️ 🖱️";

  if (t.includes("retroceso") || t.includes("borra lo que")) return "⌫";
  if (t.includes("clic derecho")) return "🖱️";
  if (t.includes("pegar") || t.includes("ctrl + v")) return "📋 Ctrl + V";
  if (t.includes("rueda del mouse")) return "🖱️↕️";
  if (t.includes("deshace") || t.includes("ctrl + z")) return "↩️ Ctrl + Z";

  if (t.includes("barra de tareas")) return "🖥️⬇️";
  if (t.includes("cierra una ventana")) return "❌";
  if (t.includes("minimizar")) return "➖";
  if (t.includes("maximizar")) return "▣";

  if (t.includes("carpeta")) return "📁";
  if (t.includes("foto") || t.includes(".jpg")) return "🖼️ .JPG";
  if (t.includes("word") || t.includes(".docx")) return "📄 .DOCX";
  if (t.includes("ordenado")) return "📂📁📁";

  if (t.includes("guarda un archivo") || t.includes("guardar seguido"))
    return "💾 Ctrl + S";

  if (t.includes("reiniciar") || t.includes("se traba"))
    return "💻🔄";

  if (t.includes("menú inicio") || t.includes("tecla abre"))
    return "⊞";

  if (t.includes("encuentras un programa") || t.includes("calculadora"))
    return "🔎";

  if (t.includes("anclar"))
    return "📌💻";

  if (t.includes("configuración") || t.includes("engrana"))
    return "⚙️";

  if (t.includes("wi-fi") || t.includes("volumen"))
    return "📶 🔊";

  if (t.includes("fondo de pantalla") || t.includes("personalizar"))
    return "🎨🖥️";

  if (t.includes("explorador"))
    return "🗂️ ⊞ + E";

  if (t.includes("ctrl + x"))
    return "✂️ Ctrl + X";

  if (t.includes("papelera") || t.includes("archivo eliminado"))
    return "🗑️↩️";

  if (t.includes("cambia el nombre") || t.includes("f2"))
    return "F2 ✏️";

  if (t.includes("ctrl + a"))
    return "Ctrl + A";

  if (t.includes("entre ventanas") || t.includes("alt + tab"))
    return "Alt + Tab";

  if (t.includes("windows + l") || t.includes("protege tu sesión"))
    return "⊞ + L 🔒";

  if (t.includes("rehace") || t.includes("ctrl + y"))
    return "Ctrl + Y";

  if (t.includes("recorta una parte"))
    return "✂️🖥️";

  if (t.includes("windows + v") || t.includes("historial de lo copiado"))
    return "📋🕘";

  if (t.includes("toda la pantalla") || t.includes("impr pant"))
    return "📸 PrtSc";

  if (t.includes("captura"))
    return "📸🖼️";

  if (t.includes("navegador"))
    return "🌐";

  if (t.includes("pestaña nueva"))
    return "Ctrl + T ➕";

  if (t.includes("ctrl + d") || t.includes("favoritos"))
    return "⭐ Ctrl + D";

  if (t.includes("dirección de una página"))
    return "🌐 🔗";

  if (t.includes("pestañas"))
    return "🗂️🌐";

  if (t.includes("buscador"))
    return "🔎🌐";

  if (t.includes("frase exacta") || t.includes("comillas"))
    return "“ 🔎 ”";

  if (t.includes("fuente") || t.includes("confiable"))
    return "🏛️✅";

  if (t.includes("buscar mejor"))
    return "🔑🔎";

  if (t.includes("dinero fácil"))
    return "⚠️💰";

  if (t.includes("campo para"))
    return "✉️➡️👤";

  if (t.includes("asunto"))
    return "✉️📝";

  if (t.includes("adjuntar"))
    return "📎📄";

  if (t.includes("símbolo") || t.includes("arroba"))
    return "@";

  if (t.includes("antes de enviar"))
    return "✉️✅";

  if (t.includes("phishing"))
    return "🎣⚠️";

  if (t.includes("clave del banco"))
    return "🏦✉️⚠️";

  if (t.includes("verificación en dos pasos"))
    return "🔐📱";

  if (t.includes("contraseña"))
    return "🔑••••••";

  if (t.includes("misma clave"))
    return "🔑⚠️";

  if (t.includes("nube"))
    return "☁️📁";

  if (t.includes("respaldos"))
    return "💾✅";

  if (t.includes("usb"))
    return "🔌➡️✅";

  if (t.includes("regla protege"))
    return "💾 + ☁️";

  return "💡";
}


// ============================================================
// FUNCIÓN PARA CREAR NIVELES
// ============================================================

function nivel(
  modulo,
  icono,
  titulo,
  lecciones,
  preguntas,
  imagen,
  dato
) {

  return {

    modulo,
    icono,
    titulo,
    imagen,
    dato,

    lecciones: lecciones.map(
      ([titulo, texto]) => ({
        titulo,
        texto
      })
    ),

    preguntas: preguntas.map(
      ([pregunta, opciones, correcta, porque]) => ({
        pregunta,
        opciones,
        correcta,
        porque,
        visual: visualPregunta(pregunta)
      })
    )
  };
}


// ============================================================
// CURSOS
// ============================================================

window.CURSOS = [

  {
    id: "computacion",

    titulo: "Computación básica",

    disponible: true,

    descripcion:
      "De cero a usuario seguro: mouse, teclado, Windows, archivos, internet y seguridad. 15 niveles en 3 módulos.",

    niveles: [

      // ======================================================
      // NIVEL 1
      // ======================================================

      nivel(
        "Fundamentos",
        "💻",
        "Conoce tu computadora",

        [
          [
            "Las partes principales",
            "El monitor muestra la imagen. El CPU (la torre) procesa la información. El teclado y el mouse sirven para darle órdenes a la computadora."
          ],

          [
            "Hardware y software",
            "El hardware es todo lo que puedes tocar: monitor, teclado, mouse. El software son los programas que no se tocan, como Word o el navegador."
          ],

          [
            "Encender con seguridad",
            "Presiona el botón de encendido una sola vez y espera a que aparezca el escritorio. Si presionas muchas veces, puedes causar errores."
          ]
        ],

        [
          [
            "¿Qué parte de la computadora muestra la imagen?",
            [
              "El monitor",
              "El teclado",
              "El mouse"
            ],
            0,
            "El monitor es la pantalla donde se ve la información."
          ],

          [
            "¿Cuál de estos es software?",
            [
              "El teclado",
              "Un programa",
              "El monitor"
            ],
            1,
            "El software son los programas: no se pueden tocar."
          ],

          [
            "¿Cuántas veces presionas el botón de encendido?",
            [
              "Muchas veces seguidas",
              "Ninguna",
              "Una vez"
            ],
            2,
            "Una sola vez; después hay que esperar al escritorio."
          ],

          [
            "¿Qué parte procesa la información?",
            [
              "El CPU",
              "El monitor",
              "El teclado"
            ],
            0,
            "El CPU es el cerebro: procesa los datos."
          ],

          [
            "El mouse y el teclado sirven para…",
            [
              "Mostrar la imagen",
              "Darle órdenes al computador",
              "Guardar archivos en la nube"
            ],
            1,
            "Son dispositivos de entrada: envían órdenes."
          ]
        ],

        "img/nivel1.svg",

        "El primer mouse se fabricó en madera, en 1964."
      ),


      // ======================================================
      // NIVEL 2
      // ======================================================

      nivel(
        "Fundamentos",
        "🖱️",
        "Mouse y teclado",

        [
          [
            "El mouse",
            "El clic izquierdo selecciona; el doble clic abre. El clic derecho muestra un menú con más opciones. La rueda sirve para subir y bajar la página."
          ],

          [
            "Teclas importantes",
            "Enter baja de línea. Espacio deja un espacio. Retroceso borra lo que está a la izquierda. Shift escribe en mayúscula."
          ],

          [
            "Atajos útiles",
            "Ctrl + C copia, Ctrl + V pega y Ctrl + Z deshace el último cambio. Se presionan al mismo tiempo."
          ]
        ],

        [
          [
            "¿Qué tecla borra lo que está a la izquierda?",
            ["Retroceso", "Enter", "Shift"],
            0,
            "Retroceso borra hacia la izquierda."
          ],

          [
            "¿Qué hace el clic derecho?",
            [
              "Apaga el equipo",
              "Muestra un menú de opciones",
              "Cierra todo"
            ],
            1,
            "Abre un menú con más opciones."
          ],

          [
            "¿Qué atajo sirve para pegar?",
            [
              "Ctrl + C",
              "Ctrl + Z",
              "Ctrl + V"
            ],
            2,
            "Ctrl + V pega lo que copiaste."
          ],

          [
            "¿Para qué sirve la rueda del mouse?",
            [
              "Para subir y bajar la página",
              "Para apagar el equipo",
              "Para borrar archivos"
            ],
            0,
            "La rueda desplaza la página."
          ],

          [
            "¿Qué atajo deshace el último cambio?",
            [
              "Ctrl + V",
              "Ctrl + Z",
              "Ctrl + C"
            ],
            1,
            "Ctrl + Z deshace la última acción."
          ]
        ],

        "img/nivel2.svg",

        "Ctrl + C y Ctrl + V son de los atajos más usados."
      ),


      // ======================================================
      // NIVEL 3
      // ======================================================

      nivel(
        "Fundamentos",
        "🪟",
        "Escritorio y ventanas",

        [
          [
            "El escritorio",
            "Es la pantalla principal. Allí están los iconos de los programas y, abajo, la barra de tareas con el botón Inicio."
          ],

          [
            "Las ventanas",
            "Cada programa se abre en una ventana. Arriba a la derecha hay tres botones: minimizar (guion), maximizar (cuadro) y cerrar (X)."
          ],

          [
            "Varias ventanas a la vez",
            "Puedes abrir varios programas. La barra de tareas muestra cuáles están abiertos y te deja cambiar de uno a otro con un clic."
          ]
        ],

        [
          [
            "¿Dónde está la barra de tareas?",
            [
              "Abajo en la pantalla",
              "Dentro del teclado",
              "En el mouse"
            ],
            0,
            "La barra de tareas está en la parte de abajo."
          ],

          [
            "¿Qué botón cierra una ventana?",
            [
              "El guion",
              "La X",
              "El cuadro"
            ],
            1,
            "La X cierra la ventana."
          ],

          [
            "¿Qué hace minimizar?",
            [
              "Borra el programa",
              "Apaga la computadora",
              "Esconde la ventana en la barra de tareas"
            ],
            2,
            "Minimizar solo esconde la ventana; el programa sigue abierto."
          ],

          [
            "¿Qué hace el botón maximizar?",
            [
              "Cierra el programa",
              "Agranda la ventana a toda la pantalla",
              "Borra la ventana"
            ],
            1,
            "Maximizar ocupa toda la pantalla."
          ],

          [
            "¿Dónde ves qué programas están abiertos?",
            [
              "En la barra de tareas",
              "En el teclado",
              "En la papelera"
            ],
            0,
            "La barra de tareas muestra los programas abiertos."
          ]
        ],

        "img/nivel3.svg",

        "Mientras más ventanas abras, más memoria usa el equipo."
      ),


      // ======================================================
      // NIVEL 4
      // ======================================================

      nivel(
        "Fundamentos",
        "📁",
        "Archivos y carpetas",

        [
          [
            "¿Qué es un archivo?",
            "Un archivo guarda información: un documento, una foto o una canción. Su nombre termina en una extensión, como .docx, .jpg o .pdf."
          ],

          [
            "¿Qué es una carpeta?",
            "Una carpeta agrupa archivos para mantenerlos ordenados, igual que una carpeta de papel."
          ],

          [
            "Crear una carpeta",
            "Haz clic derecho en un espacio vacío, elige Nuevo y luego Carpeta. Escribe el nombre y presiona Enter."
          ]
        ],

        [
          [
            "¿Para qué sirve una carpeta?",
            [
              "Para agrupar y ordenar archivos",
              "Para apagar el equipo",
              "Para escribir en mayúscula"
            ],
            0,
            "Las carpetas ordenan los archivos."
          ],

          [
            "¿Qué extensión tiene normalmente una foto?",
            [
              ".docx",
              ".jpg",
              ".exe"
            ],
            1,
            ".jpg es una de las extensiones más comunes de imagen."
          ],

          [
            "¿Cómo se crea una carpeta?",
            [
              "Doble clic en el monitor",
              "Presionando Shift",
              "Clic derecho, Nuevo, Carpeta"
            ],
            2,
            "Clic derecho, Nuevo y Carpeta."
          ],

          [
            "¿Qué extensión tiene un documento de Word?",
            [
              ".jpg",
              ".mp3",
              ".docx"
            ],
            2,
            "Word guarda sus documentos como .docx."
          ],

          [
            "Para tener todo ordenado conviene…",
            [
              "Dejar todo en el escritorio",
              "Usar carpetas con nombres claros",
              "Ponerles el mismo nombre"
            ],
            1,
            "Las carpetas con buenos nombres facilitan encontrar todo."
          ]
        ],

        "img/nivel4.svg",

        "La extensión indica con qué programa se abre el archivo."
      ),


      // ======================================================
      // NIVEL 5
      // ======================================================

      nivel(
        "Fundamentos",
        "💾",
        "Guardar y apagar",

        [
          [
            "Guardar tu trabajo",
            "Presiona Ctrl + S para guardar. Elige la carpeta y ponle un nombre claro. Guarda seguido para no perder tu trabajo."
          ],

          [
            "Apagar correctamente",
            "Cierra tus programas, abre el menú Inicio, elige el botón de encendido y haz clic en Apagar. Nunca desconectes la computadora para apagarla."
          ],

          [
            "Reiniciar y suspender",
            "Reiniciar apaga y vuelve a encender el equipo; sirve cuando algo se traba. Suspender lo deja en reposo para volver rápido a tu trabajo."
          ]
        ],

        [
          [
            "¿Qué atajo guarda un archivo?",
            ["Ctrl + S", "Ctrl + V", "Ctrl + Z"],
            0,
            "Ctrl + S guarda tu trabajo."
          ],

          [
            "¿Cómo se apaga bien la computadora?",
            [
              "Desconectándola",
              "Inicio, encendido, Apagar",
              "Cerrando solo la tapa"
            ],
            1,
            "Desconectarla puede dañar archivos."
          ],

          [
            "¿Para qué sirve Reiniciar?",
            [
              "Para borrar tus archivos",
              "Para cambiar el monitor",
              "Para volver a arrancar el equipo cuando algo se traba"
            ],
            2,
            "Reiniciar suele solucionar fallos y es seguro."
          ],

          [
            "¿Por qué debes guardar seguido?",
            [
              "Para no perder tu trabajo si algo falla",
              "Para que el monitor brille más",
              "Para gastar menos luz"
            ],
            0,
            "Si el equipo falla, lo guardado se conserva."
          ],

          [
            "Si tu equipo se traba, puedes…",
            [
              "Desconectarlo de golpe",
              "Reiniciarlo",
              "Golpear el teclado"
            ],
            1,
            "Reiniciar es la forma segura de arrancar de nuevo."
          ]
        ],

        "img/nivel5.svg",

        "Suspender gasta muy poca energía y te deja volver rápido."
      ),


      // ======================================================
      // NIVEL 6
      // ======================================================

      nivel(
        "Windows en acción",
        "🔎",
        "Menú Inicio y búsqueda",

        [
          [
            "Abrir el menú Inicio",
            "Haz clic en el botón de Windows o presiona la tecla con el logo de Windows. Allí están tus programas y opciones."
          ],

          [
            "Buscar casi todo",
            "Con el menú abierto, escribe el nombre de un programa, archivo o configuración. Windows te muestra los resultados."
          ],

          [
            "Anclar programas",
            "Si usas mucho un programa, haz clic derecho sobre él y elige Anclar. Así lo tendrás siempre a mano."
          ]
        ],

        [
          [
            "¿Qué tecla abre el menú Inicio?",
            [
              "La tecla con el logo de Windows",
              "Retroceso",
              "Bloq Mayús"
            ],
            0,
            "Esa tecla abre el menú Inicio."
          ],

          [
            "¿Cómo encuentras un programa rápido?",
            [
              "Apagando la computadora",
              "Escribiendo su nombre en la búsqueda",
              "Moviendo el monitor"
            ],
            1,
            "Escribir su nombre lo encuentra al instante."
          ],

          [
            "¿Qué significa anclar un programa?",
            [
              "Borrarlo",
              "Dejarlo con acceso rápido",
              "Cambiarle el nombre"
            ],
            1,
            "Anclar deja un acceso rápido."
          ],

          [
            "Para abrir la calculadora desde Inicio escribes…",
            [
              "Su nombre",
              "Una contraseña",
              "Una extensión"
            ],
            0,
            "Escribir el nombre del programa lo encuentra."
          ],

          [
            "Anclar un programa sirve para…",
            [
              "Eliminarlo",
              "Tenerlo siempre a mano",
              "Apagar la computadora"
            ],
            1,
            "Anclar deja un acceso rápido."
          ]
        ],

        "img/nivel6.svg",

        "Desde el mismo cuadro buscas programas, archivos y ajustes."
      ),


      // ======================================================
      // NIVEL 7
      // ======================================================

      nivel(
        "Windows en acción",
        "⚙️",
        "Configuración básica",

        [
          [
            "Abrir Configuración",
            "En el menú Inicio busca el icono de engranaje. Desde allí cambias pantalla, sonido, red y aplicaciones."
          ],

          [
            "Volumen, brillo y Wi-Fi",
            "En la esquina inferior derecha están los iconos de sonido, red y batería."
          ],

          [
            "Fondo de pantalla",
            "Haz clic derecho en el escritorio, elige Personalizar y escoge la imagen que más te guste."
          ]
        ],

        [
          [
            "¿Con qué icono se abre Configuración?",
            ["Un engranaje", "Una lupa", "Una carpeta"],
            0,
            "El engranaje es el icono de Configuración."
          ],

          [
            "¿Dónde te conectas a una red Wi-Fi?",
            [
              "En el teclado",
              "En el icono de red de la barra de tareas",
              "En el botón de encendido"
            ],
            1,
            "El icono de red está en la barra de tareas."
          ],

          [
            "¿Cómo cambias el fondo de pantalla?",
            [
              "Presionando Enter",
              "Moviendo el mouse rápido",
              "Clic derecho en el escritorio, Personalizar"
            ],
            2,
            "Clic derecho en el escritorio y Personalizar."
          ],

          [
            "¿Dónde ajustas rápido el volumen y el Wi-Fi?",
            [
              "Esquina inferior derecha",
              "En la papelera",
              "En el CPU"
            ],
            0,
            "Allí están los iconos de sonido, red y batería."
          ],

          [
            "¿Qué cambia la opción Personalizar?",
            [
              "La velocidad del internet",
              "El aspecto, como el fondo",
              "El tamaño del disco"
            ],
            1,
            "Personalizar cambia el aspecto del escritorio."
          ]
        ],

        "img/nivel7.svg",

        "Configuración reúne pantalla, sonido, red y aplicaciones."
      ),


      // ======================================================
      // NIVEL 8
      // ======================================================

      nivel(
        "Windows en acción",
        "🗂️",
        "Explorador de archivos",

        [
          [
            "Abrir el Explorador",
            "Presiona Windows + E. Verás carpetas como Documentos, Imágenes y Descargas."
          ],

          [
            "Copiar y mover",
            "Ctrl + C copia. Ctrl + X corta para mover. Ctrl + V pega."
          ],

          [
            "Renombrar y eliminar",
            "Selecciona el archivo y presiona F2 para cambiarle el nombre. Si lo eliminas, va a la Papelera."
          ]
        ],

        [
          [
            "¿Qué atajo abre el Explorador de archivos?",
            ["Windows + E", "Ctrl + P", "Alt + F4"],
            0,
            "Windows + E abre el Explorador."
          ],

          [
            "¿Qué hace Ctrl + X?",
            [
              "Copia y deja el original",
              "Corta para mover el archivo",
              "Abre el archivo"
            ],
            1,
            "Cortar mueve el archivo."
          ],

          [
            "¿A dónde va un archivo eliminado?",
            [
              "Se borra para siempre",
              "A la Papelera de reciclaje",
              "Al monitor"
            ],
            1,
            "Va a la Papelera y se puede recuperar."
          ],

          [
            "¿Qué tecla cambia el nombre de un archivo?",
            ["F2", "F5", "Esc"],
            0,
            "F2 permite renombrar el archivo."
          ],

          [
            "Eliminaste un archivo sin querer. ¿Dónde lo buscas?",
            [
              "En el monitor",
              "En la Papelera de reciclaje",
              "En el mouse"
            ],
            1,
            "Lo eliminado va a la Papelera."
          ]
        ],

        "img/nivel8.svg",

        "Mientras no vacíes la Papelera, puedes restaurar lo eliminado."
      ),


      // ======================================================
      // NIVEL 9
      // ======================================================

      nivel(
        "Windows en acción",
        "⌨️",
        "Atajos de teclado",

        [
          [
            "Selección y edición",
            "Ctrl + A selecciona todo. Ctrl + C copia, Ctrl + X corta, Ctrl + V pega, Ctrl + Z deshace y Ctrl + Y rehace."
          ],

          [
            "Moverte entre ventanas",
            "Alt + Tab cambia de una ventana a otra. Windows + D muestra el escritorio."
          ],

          [
            "Protegerte rápido",
            "Windows + L bloquea la computadora al instante."
          ]
        ],

        [
          [
            "¿Qué hace Ctrl + A?",
            [
              "Selecciona todo",
              "Apaga el equipo",
              "Abre internet"
            ],
            0,
            "Ctrl + A selecciona todo."
          ],

          [
            "¿Qué atajo cambia entre ventanas?",
            [
              "Ctrl + P",
              "Alt + Tab",
              "Shift + Z"
            ],
            1,
            "Alt + Tab salta entre ventanas."
          ],

          [
            "¿Qué hace Windows + L?",
            [
              "Abre Word",
              "Cierra internet",
              "Bloquea la computadora"
            ],
            2,
            "Bloquea la sesión al instante."
          ],

          [
            "¿Qué atajo rehace lo que deshiciste?",
            [
              "Ctrl + Y",
              "Ctrl + A",
              "Alt + Tab"
            ],
            0,
            "Ctrl + Y rehace la acción."
          ],

          [
            "Te levantas de tu puesto. ¿Qué atajo protege tu sesión?",
            [
              "Windows + D",
              "Windows + L",
              "Ctrl + C"
            ],
            1,
            "Windows + L bloquea la computadora."
          ]
        ],

        "img/nivel9.svg",

        "Alt + Tab es la forma más rápida de saltar entre programas."
      ),


      // ======================================================
      // NIVEL 10
      // ======================================================

      nivel(
        "Windows en acción",
        "📸",
        "Capturas y portapapeles",

        [
          [
            "Captura completa",
            "La tecla Impr Pant copia lo que se ve en toda la pantalla."
          ],

          [
            "Recortar una parte",
            "Windows + Shift + S permite seleccionar una parte de la pantalla."
          ],

          [
            "Historial del portapapeles",
            "Windows + V muestra lo último que copiaste."
          ]
        ],

        [
          [
            "¿Qué atajo recorta una parte de la pantalla?",
            [
              "Windows + Shift + S",
              "Ctrl + Q",
              "Alt + F"
            ],
            0,
            "Te deja elegir un área para capturar."
          ],

          [
            "Después de copiar una captura, ¿cómo la pegas?",
            [
              "Con Retroceso",
              "Con Ctrl + V",
              "Con Enter"
            ],
            1,
            "Ctrl + V pega lo copiado."
          ],

          [
            "¿Qué muestra Windows + V?",
            [
              "Tus contraseñas",
              "La batería",
              "El historial de lo copiado"
            ],
            2,
            "Muestra lo último que copiaste."
          ],

          [
            "¿Qué tecla copia toda la pantalla?",
            [
              "Impr Pant (PrtSc)",
              "Enter",
              "Esc"
            ],
            0,
            "Impr Pant captura toda la pantalla."
          ],

          [
            "¿Dónde puedes pegar una captura?",
            [
              "Solo en el monitor",
              "En Paint o en un documento",
              "En el cable"
            ],
            1,
            "Puedes pegarla en un programa que admita imágenes."
          ]
        ],

        "img/nivel10.svg",

        "Windows + Shift + S funciona como unas tijeras para la pantalla."
      ),


      // ======================================================
      // NIVEL 11
      // ======================================================

      nivel(
        "Internet y seguridad",
        "🌐",
        "El navegador web",

        [
          [
            "¿Qué es un navegador?",
            "Es el programa que permite ver páginas de internet. Chrome, Edge y Firefox son navegadores."
          ],

          [
            "Barra de direcciones y pestañas",
            "En la barra de direcciones escribes la página. Ctrl + T abre una pestaña nueva."
          ],

          [
            "Guardar favoritos",
            "Ctrl + D guarda una página en tus favoritos."
          ]
        ],

        [
          [
            "¿Cuál de estos es un navegador?",
            ["Word", "Chrome", "Paint"],
            1,
            "Chrome sirve para ver páginas web."
          ],

          [
            "¿Qué atajo abre una pestaña nueva?",
            [
              "Ctrl + T",
              "Ctrl + Z",
              "Windows + L"
            ],
            0,
            "Ctrl + T abre una pestaña nueva."
          ],

          [
            "¿Para qué sirve Ctrl + D?",
            [
              "Para apagar",
              "Para borrar el historial",
              "Para guardar la página en favoritos"
            ],
            2,
            "Guarda la página en favoritos."
          ],

          [
            "¿Dónde escribes la dirección de una página?",
            [
              "En la barra de direcciones",
              "En la papelera",
              "En el escritorio"
            ],
            0,
            "La barra de direcciones está arriba del navegador."
          ],

          [
            "Las pestañas sirven para…",
            [
              "Apagar internet",
              "Abrir varias páginas a la vez",
              "Borrar el historial"
            ],
            1,
            "Cada pestaña puede mostrar una página distinta."
          ]
        ],

        "img/nivel11.svg",

        "Chrome, Edge y Firefox muestran páginas web."
      ),


      // ======================================================
      // NIVEL 12
      // ======================================================

      nivel(
        "Internet y seguridad",
        "🔍",
        "Buscar en internet",

        [
          [
            "Palabras clave",
            "En un buscador escribe pocas palabras importantes."
          ],

          [
            "Búsquedas más precisas",
            "Una frase entre comillas se busca de forma exacta."
          ],

          [
            "Fuentes confiables",
            "Prefiere páginas oficiales, universidades e instituciones conocidas."
          ]
        ],

        [
          [
            "¿Para qué sirve un buscador?",
            [
              "Para encontrar información en internet",
              "Para encender la pantalla",
              "Para escribir cartas"
            ],
            0,
            "Un buscador encuentra información en internet."
          ],

          [
            "¿Cómo buscas una frase exacta?",
            [
              "En mayúsculas",
              "Con muchos espacios",
              "Entre comillas"
            ],
            2,
            "Las comillas buscan una frase exacta."
          ],

          [
            "¿Qué fuente es más confiable?",
            [
              "Un anuncio emergente",
              "El sitio oficial de una institución",
              "Un mensaje de cadena"
            ],
            1,
            "Los sitios oficiales son más confiables."
          ],

          [
            "Para buscar mejor conviene escribir…",
            [
              "Pocas palabras importantes",
              "Un párrafo completo",
              "Solo números"
            ],
            0,
            "Las palabras clave dan mejores resultados."
          ],

          [
            "Un sitio promete dinero fácil. ¿Qué haces?",
            [
              "Das tus datos",
              "Desconfías",
              "Lo compartes"
            ],
            1,
            "Las promesas milagrosas pueden ser estafas."
          ]
        ],

        "img/nivel12.svg",

        "Puedes agregar la palabra PDF para buscar documentos."
      ),


      // ======================================================
      // NIVEL 13
      // ======================================================

      nivel(
        "Internet y seguridad",
        "✉️",
        "Correo electrónico",

        [
          [
            "Tu dirección de correo",
            "Una dirección tiene una forma como usuario@dominio.com."
          ],

          [
            "Partes de un mensaje",
            "Para indica quién recibe el correo. Asunto resume el mensaje."
          ],

          [
            "Buenas costumbres",
            "Escribe un asunto claro y revisa el mensaje antes de enviarlo."
          ]
        ],

        [
          [
            "¿Qué va en el campo Para?",
            [
              "El asunto",
              "La dirección de quien recibe",
              "El archivo adjunto"
            ],
            1,
            "Para lleva la dirección de quien recibe."
          ],

          [
            "¿Qué es el Asunto?",
            [
              "Un resumen corto del mensaje",
              "La contraseña",
              "El nombre del programa"
            ],
            0,
            "El asunto resume el mensaje."
          ],

          [
            "¿Qué significa adjuntar?",
            [
              "Borrar el mensaje",
              "Cambiar de correo",
              "Enviar un archivo junto al mensaje"
            ],
            2,
            "Adjuntar envía un archivo con el correo."
          ],

          [
            "¿Qué símbolo separa el usuario del dominio?",
            [
              "La arroba (@)",
              "El guion",
              "La coma"
            ],
            0,
            "Ejemplo: usuario@correo.com."
          ],

          [
            "Antes de enviar un correo debes…",
            [
              "Escribirlo en mayúsculas",
              "Revisarlo",
              "Borrarlo"
            ],
            1,
            "Revisar evita errores."
          ]
        ],

        "img/nivel13.svg",

        "CC significa con copia."
      ),


      // ======================================================
      // NIVEL 14
      // ======================================================

      nivel(
        "Internet y seguridad",
        "🛡️",
        "Contraseñas y estafas",

        [
          [
            "Contraseñas fuertes",
            "Usa contraseñas largas con letras, números y símbolos."
          ],

          [
            "El phishing",
            "El phishing usa mensajes falsos para intentar robar tus datos."
          ],

          [
            "Verificación en dos pasos",
            "Agrega una segunda confirmación además de la contraseña."
          ]
        ],

        [
          [
            "¿Qué es el phishing?",
            [
              "Un mensaje falso para robar tus datos",
              "Un tipo de teclado",
              "Un programa de dibujo"
            ],
            0,
            "Es un engaño para robar tus datos."
          ],

          [
            "Un correo te pide tu clave del banco. ¿Qué haces?",
            [
              "La envías rápido",
              "La compartes con un amigo",
              "No respondes y lo reportas"
            ],
            2,
            "No debes compartir tus claves."
          ],

          [
            "¿Qué es la verificación en dos pasos?",
            [
              "Escribir la clave dos veces",
              "Una segunda confirmación además de la contraseña",
              "Apagar y encender"
            ],
            1,
            "Es una segunda capa de seguridad."
          ],

          [
            "¿Cuál es una contraseña más fuerte?",
            [
              "Mi cumpleaños",
              "T4ller#Seguro27",
              "123456"
            ],
            1,
            "Una contraseña fuerte mezcla diferentes caracteres."
          ],

          [
            "¿Es buena idea usar la misma clave en todo?",
            [
              "No, si una se filtra caen todas",
              "Sí, así no se te olvida",
              "Sí, es más seguro"
            ],
            0,
            "Es mejor usar contraseñas diferentes."
          ]
        ],

        "img/nivel14.svg",

        "Nunca compartas tus claves ni códigos de seguridad."
      ),


      // ======================================================
      // NIVEL 15
      // ======================================================

      nivel(
        "Internet y seguridad",
        "☁️",
        "Respaldo y nube",

        [
          [
            "Dónde guardar copias",
            "Una memoria USB o disco externo sirve para respaldar archivos."
          ],

          [
            "La nube",
            "La nube permite guardar archivos en internet."
          ],

          [
            "La regla del respaldo",
            "Guarda los archivos importantes en más de un lugar."
          ]
        ],

        [
          [
            "¿Qué es la nube?",
            [
              "Espacio en internet para guardar archivos",
              "Un tipo de monitor",
              "Una tecla especial"
            ],
            0,
            "La nube guarda archivos en internet."
          ],

          [
            "¿Por qué hacer respaldos?",
            [
              "Para gastar espacio",
              "Para recuperar archivos si algo se daña",
              "Para cambiar el fondo"
            ],
            1,
            "Un respaldo te salva si algo falla."
          ],

          [
            "Antes de sacar una USB, ¿qué debes hacer?",
            [
              "Jalarla rápido",
              "Apagar el monitor",
              "Expulsarla con seguridad"
            ],
            2,
            "Expulsar evita dañar archivos."
          ],

          [
            "¿Qué regla protege tu trabajo?",
            [
              "Guardarlo en dos lugares distintos",
              "Guardarlo solo en el escritorio",
              "No guardarlo"
            ],
            0,
            "Si un lugar falla, tienes otra copia."
          ],

          [
            "¿Cuál es un ejemplo de la nube?",
            [
              "El teclado",
              "Google Drive",
              "La barra de tareas"
            ],
            1,
            "Google Drive guarda archivos en internet."
          ]
        ],

        "img/nivel15.svg",

        "La nube permite acceder a tus archivos desde otros equipos."
      )
    ]
  },


  {
    id: "internet",
    titulo: "Internet y correo electrónico",
    disponible: false,
    descripcion: "Navega con seguridad y crea tu primer correo.",
    niveles: []
  },


  {
    id: "oficina",
    titulo: "Word y herramientas de oficina",
    disponible: false,
    descripcion: "Escribe documentos, hojas de cálculo y presentaciones.",
    niveles: []
  },


  {
    id: "seguridad",
    titulo: "Seguridad digital",
    disponible: false,
    descripcion: "Protege tus cuentas, contraseñas y datos personales.",
    niveles: []
  }
];


// ============================================================
// PROGRESO
// ============================================================

window.Progreso = {

  clave: "impulsoDigitalProgreso",

  leer() {

    try {

      const datos =
        JSON.parse(
          localStorage.getItem(this.clave)
        );

      if (
        datos &&
        Array.isArray(datos.completados)
      ) {

        return datos;

      }

    } catch (e) {}

    return {
      completados: [],
      puntos: 0
    };
  },


  guardar(datos) {

    try {

      localStorage.setItem(
        this.clave,
        JSON.stringify(datos)
      );

    } catch (e) {}
  },


  reiniciar() {

    try {

      localStorage.removeItem(
        this.clave
      );

    } catch (e) {}
  },


  nivelActual(total = 15) {

    return Math.min(
      this.leer().completados.length + 1,
      total
    );
  },


  porcentaje(total = 15) {

    return Math.round(
      (
        this.leer().completados.length /
        total
      ) * 100
    );
  },


  rango(total = 15) {

    const avance =
      this.leer().completados.length /
      total;

    if (avance >= 1)
      return "Maestro digital";

    if (avance >= 0.66)
      return "Experto";

    if (avance >= 0.4)
      return "Explorador";

    if (avance >= 0.2)
      return "Aprendiz";

    return "Principiante";
  }
};