<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>IMPULSO DIGITAL</title>

  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Poppins:wght@400;500;600;700;800&display=swap" rel="stylesheet">

  <link rel="stylesheet" href="style.css">
  <link rel="stylesheet" href="home.css">

  <!-- Three.js: motor 3D -->
  <script type="importmap">
  {
    "imports": {
      "three": "https://cdn.jsdelivr.net/npm/three@0.160.0/build/three.module.js",
      "three/addons/": "https://cdn.jsdelivr.net/npm/three@0.160.0/examples/jsm/"
    }
  }
  </script>
</head>
<body>

  <header class="barra">
    <a class="logo" href="index.html">IMPULSO DIGITAL</a>
    <nav aria-label="Principal">
      <a href="#cursos">Cursos</a>
    </nav>
  </header>

  <section class="hero">
    <div class="hero-texto">
      <h1>Aprende desde cero.<br>Avanza a tu ritmo.<br>Sube de nivel.</h1>
      <p class="lema">“Conectando personas, abriendo oportunidades.”</p>
      <p class="descripcion">Aprende habilidades digitales de manera sencilla, práctica e interactiva. Avanza por niveles, supera desafíos y desarrolla conocimientos que podrás utilizar en tu vida académica, laboral y personal.</p>

      <div class="botones">
        <a class="boton boton-principal" id="btnComenzar" href="curso.html?curso=computacion&nivel=1">Comenzar a aprender</a>
        <a class="boton boton-borde" href="#cursos">Explorar cursos</a>
      </div>

      <p class="dato"><strong>5</strong> niveles en Computación básica</p>
    </div>

    <div class="hero-3d">
      <canvas id="escena3d" role="img" aria-label="Laptop en 3D con tu progreso en Computación básica"></canvas>
    </div>
  </section>

  <section class="cursos" id="cursos">
    <h2>Elige tu curso</h2>
    <div class="cursos-grid" id="listaCursos"></div>
  </section>

  <footer class="pie">
    <p>IMPULSO DIGITAL — Conectando personas, abriendo oportunidades.</p>
  </footer>

  <!-- data.js primero (define CURSOS y Progreso), después home.js -->
  <script src="data.js"></script>
  <script type="module" src="home.js"></script>
</body>
</html>