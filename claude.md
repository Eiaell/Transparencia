CLAUDE.md para "Elecciones Perú 2026: Transparencia de Partidos Políticos"
1. Resumen del Proyecto
El objetivo es construir una página web estática, simple e interactiva para las elecciones peruanas de 2026. La página mostrará un grid (rejilla) de partidos políticos. Al hacer clic en un partido, se abrirá un pop-up (modal) con información detallada.
IMPORTANT: El desarrollador es principiante. El código generado debe ser claro, fácil de entender y con comentarios explicativos. El enfoque principal es mobile-first.
2. Tecnologías Obligatorias
HTML5: Para la estructura semántica.
CSS3: Para estilos personalizados.
Bootstrap 5: DEBES USAR BOOTSTRAP para el sistema de grid, componentes como el modal y para asegurar que el diseño sea responsive. Carga los archivos desde una CDN.
JavaScript (Vanilla): Para la interactividad. NO USAR frameworks como React, Vue o Angular. Toda la lógica debe estar en un solo archivo JS.
3. Estructura de Archivos
Genera los archivos y carpetas siguiendo esta estructura:
code
Code
/
|-- index.html      # Archivo principal que contiene la estructura.
|-- style.css       # Hoja de estilos para personalizaciones visuales.
|-- js/
|   |-- main.js     # Lógica para generar el grid y manejar los clics.
|-- img/
|   |-- (Aquí se guardarán los logos de los partidos, ej: ap.png, fp.png)
4. Lógica y Componentes Clave
index.html
Header: Debe ser grande y visualmente impactante. Deja espacio para un título principal (<h1>Elecciones Perú 2026</h1>) y un posible logo o imagen que el usuario agregará después.
Barra de Transparencia: Justo debajo del header, crea un div que ocupe todo el ancho con un fondo distintivo y el texto "TRANSPARENCIA" en mayúsculas y negrita.
Grid Container: Un <main> con un <div> que tenga un id="party-grid". Este contenedor estará vacío inicialmente; JavaScript lo llenará.
Modal de Bootstrap: Incluye la estructura HTML completa para un modal de Bootstrap. Debe estar oculto por defecto. Asígnale IDs claros a los elementos que cambiarán (ej. modal-party-name, modal-party-logo, modal-party-proposals).
Footer: Un pie de página simple con un disclaimer y enlaces a las webs de la ONPE y el JNE.
style.css
Estilos Generales: Define una fuente legible (ej. Roboto de Google Fonts).
Header y Barra de Transparencia: Dales estilos únicos para que destaquen (colores, sombras, etc.).
Casilleros del Grid (.party-card):
Deben ser cuadrados o con una proporción fija.
Aplica un cursor: pointer para indicar que son clickables.
MUST: Implementa un efecto hover sutil (ej. un ligero zoom o cambio de sombra) para mejorar la interactividad.
El diseño debe ser limpio, con el logo del partido, nombre y slogan corto.
Responsividad: Asegúrate de que el grid se adapte a móviles. Usa 2 columnas en pantallas pequeñas (col-6) y 3 o 4 en pantallas más grandes (col-md-4, col-lg-3).
js/main.js
Datos de Partidos: Crea un array de objetos llamado partidos. Cada objeto debe tener: id, nombre, logo (ruta al archivo en /img/), slogan, lider, propuestas (un array de strings), y candidatos.
Función renderGrid():
Esta función debe ejecutarse cuando la página cargue.
Debe iterar sobre el array partidos.
Por cada partido, debe generar el HTML de un casillero (<div class="party-card">...</div>).
IMPORTANTE: Cada casillero debe tener un atributo data-id con el id del partido correspondiente.
Añade todo el HTML generado al contenedor #party-grid.
Manejo de Clics:
Añade un único event listener al contenedor #party-grid.
Cuando se haga clic, comprueba si el objetivo fue un .party-card.
Obtén el data-id del casillero clickeado.
Busca el partido correspondiente en el array partidos.
Llama a una función showModal(partido) pasándole el objeto del partido encontrado.
Función showModal(partido):
Esta función recibe un objeto de partido.
Usa los datos del objeto para poblar los elementos del modal (nombre, logo, lista de propuestas, etc.).
Finalmente, usa el método de JavaScript de Bootstrap para mostrar el modal.
5. Flujo de Trabajo Sugerido
Pídeme que genere la estructura de archivos.
Pídeme el código completo para index.html, incluyendo las CDN de Bootstrap.
Pídeme el código para style.css con los estilos básicos y el diseño responsive.
Pídeme el código para js/main.js, incluyendo el array de datos de ejemplo y toda la lógica.