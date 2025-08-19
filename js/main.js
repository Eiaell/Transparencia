// Array de datos de los partidos políticos
// Cada partido tiene: id, nombre, logo, slogan, lider, propuestas, candidatos
const partidos = [
    {
        id: 'ap',
        nombre: 'Acción Popular',
        logo: 'img/ap.png',
        slogan: 'La democracia es nuestra meta',
        lider: 'Mesías Guevara',
        propuestas: [
            'Modernización del Estado y descentralización efectiva',
            'Desarrollo de infraestructura rural y urbana',
            'Fortalecimiento de la educación pública',
            'Impulso a la pequeña y mediana empresa',
            'Reforma del sistema de salud'
        ],
        candidatos: [
            'Presidente: Mesías Guevara',
            'Vicepresidente 1: Por definir',
            'Vicepresidente 2: Por definir'
        ]
    },
    {
        id: 'fp',
        nombre: 'Fuerza Popular',
        logo: 'img/fp.png',
        slogan: 'Fuerza para todos',
        lider: 'Keiko Fujimori',
        propuestas: [
            'Reactivación económica y generación de empleo',
            'Lucha frontal contra la corrupción',
            'Seguridad ciudadana y orden público',
            'Modernización de la justicia',
            'Apoyo a los emprendedores'
        ],
        candidatos: [
            'Presidente: Por definir',
            'Vicepresidente 1: Por definir',
            'Vicepresidente 2: Por definir'
        ]
    },
    {
        id: 'app',
        nombre: 'Alianza Para el Progreso',
        logo: 'img/app.png',
        slogan: 'Trabajo, honestidad y desarrollo',
        lider: 'César Acuña',
        propuestas: [
            'Revolución educativa con tecnología',
            'Desarrollo sostenible y medio ambiente',
            'Programa masivo de vivienda social',
            'Modernización del agro peruano',
            'Fortalecimiento del sistema financiero'
        ],
        candidatos: [
            'Presidente: Por definir',
            'Vicepresidente 1: Por definir',
            'Vicepresidente 2: Por definir'
        ]
    },
    {
        id: 'ppl',
        nombre: 'Partido Político Libre',
        logo: 'img/ppl.png',
        slogan: 'Libertad y progreso',
        lider: 'Por definir',
        propuestas: [
            'Libertad económica y libre mercado',
            'Reducción del aparato estatal',
            'Promoción de la inversión privada',
            'Defensa de los derechos individuales',
            'Modernización tributaria'
        ],
        candidatos: [
            'Presidente: Por definir',
            'Vicepresidente 1: Por definir',
            'Vicepresidente 2: Por definir'
        ]
    },
    {
        id: 'pp',
        nombre: 'Partido del Pueblo',
        logo: 'img/pp.png',
        slogan: 'El pueblo primero',
        lider: 'Por definir',
        propuestas: [
            'Justicia social y redistribución equitativa',
            'Fortalecimiento de los servicios públicos',
            'Protección de los derechos laborales',
            'Desarrollo inclusivo y sostenible',
            'Participación ciudadana en las decisiones'
        ],
        candidatos: [
            'Presidente: Por definir',
            'Vicepresidente 1: Por definir',
            'Vicepresidente 2: Por definir'
        ]
    },
    {
        id: 'pn',
        nombre: 'Partido Nacional',
        logo: 'img/pn.png',
        slogan: 'Unidad y progreso nacional',
        lider: 'Por definir',
        propuestas: [
            'Fortalecimiento de la identidad nacional',
            'Desarrollo de las regiones',
            'Seguridad nacional y defensa',
            'Promoción de la cultura peruana',
            'Integración latinoamericana'
        ],
        candidatos: [
            'Presidente: Por definir',
            'Vicepresidente 1: Por definir',
            'Vicepresidente 2: Por definir'
        ]
    }
];

// Función para generar el grid de partidos
// Esta función se ejecuta cuando la página carga
function renderGrid() {
    // Obtener el contenedor donde se mostrarán los partidos
    const gridContainer = document.getElementById('party-grid');
    
    // Limpiar el contenedor por si ya tiene contenido
    gridContainer.innerHTML = '';
    
    // Iterar sobre cada partido en el array
    partidos.forEach(partido => {
        // Crear el HTML para cada partido
        // Usando Bootstrap: col-12 (1 columna en móvil), col-md-6 (2 en tablet), col-lg-4 (3 en desktop)
        const partyCard = `
            <div class="col-12 col-md-6 col-lg-4">
                <div class="party-card" data-id="${partido.id}">
                    <img src="${partido.logo}" alt="Logo de ${partido.nombre}" class="party-logo" 
                         onerror="this.src='img/placeholder.png'">
                    <h3 class="party-name">${partido.nombre}</h3>
                    <p class="party-slogan">${partido.slogan}</p>
                </div>
            </div>
        `;
        
        // Añadir el HTML generado al contenedor
        gridContainer.innerHTML += partyCard;
    });
}

// Función para manejar los clics en los partidos
// Usa event delegation para mejor rendimiento
function setupClickHandlers() {
    // Obtener el contenedor del grid
    const gridContainer = document.getElementById('party-grid');
    
    // Añadir un solo event listener al contenedor padre
    gridContainer.addEventListener('click', function(event) {
        // Buscar el elemento .party-card más cercano al elemento clickeado
        const partyCard = event.target.closest('.party-card');
        
        // Si se hizo clic en una party-card
        if (partyCard) {
            // Obtener el ID del partido desde el atributo data-id
            const partyId = partyCard.getAttribute('data-id');
            
            // Buscar el partido correspondiente en el array
            const partido = partidos.find(p => p.id === partyId);
            
            // Si encontramos el partido, mostrar el modal
            if (partido) {
                showModal(partido);
            }
        }
    });
}

// Función para mostrar el modal con información del partido
function showModal(partido) {
    // Obtener referencias a los elementos del modal
    const modalTitle = document.getElementById('modal-party-name');
    const modalLogo = document.getElementById('modal-party-logo');
    const modalLeader = document.getElementById('modal-party-leader');
    const modalSlogan = document.getElementById('modal-party-slogan');
    const modalProposals = document.getElementById('modal-party-proposals');
    const modalCandidates = document.getElementById('modal-party-candidates');
    
    // Llenar los elementos del modal con los datos del partido
    modalTitle.textContent = partido.nombre;
    modalLogo.src = partido.logo;
    modalLogo.alt = `Logo de ${partido.nombre}`;
    modalLeader.textContent = partido.lider;
    modalSlogan.textContent = partido.slogan;
    
    // Limpiar y llenar la lista de propuestas
    modalProposals.innerHTML = '';
    partido.propuestas.forEach(propuesta => {
        const listItem = document.createElement('li');
        listItem.textContent = propuesta;
        modalProposals.appendChild(listItem);
    });
    
    // Limpiar y llenar la lista de candidatos
    modalCandidates.innerHTML = '';
    partido.candidatos.forEach(candidato => {
        const candidateDiv = document.createElement('div');
        candidateDiv.className = 'candidate-item';
        candidateDiv.textContent = candidato;
        modalCandidates.appendChild(candidateDiv);
    });
    
    // Mostrar el modal usando Bootstrap
    const modal = new bootstrap.Modal(document.getElementById('partyModal'));
    modal.show();
}

// Función para manejar errores de imágenes
function setupImageErrorHandling() {
    // Crear una imagen placeholder en caso de que no existan los logos
    const placeholderSVG = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='100' height='100' viewBox='0 0 100 100'%3E%3Crect width='100' height='100' fill='%23e9ecef'/%3E%3Ctext x='50' y='50' font-family='Arial' font-size='12' text-anchor='middle' dy='.3em' fill='%23adb5bd'%3ELogo%3C/text%3E%3C/svg%3E";
    
    // Actualizar los partidos para usar placeholder si no existe imagen
    partidos.forEach(partido => {
        if (!partido.logo || partido.logo === 'img/placeholder.png') {
            partido.logo = placeholderSVG;
        }
    });
}

// Función principal que se ejecuta cuando el DOM está listo
function initializeApp() {
    // Configurar manejo de errores de imágenes
    setupImageErrorHandling();
    
    // Generar el grid de partidos
    renderGrid();
    
    // Configurar los manejadores de eventos para los clics
    setupClickHandlers();
    
    console.log('Aplicación de Transparencia Electoral inicializada correctamente');
    console.log(`Se cargaron ${partidos.length} partidos políticos`);
}

// Ejecutar la aplicación cuando el DOM esté completamente cargado
document.addEventListener('DOMContentLoaded', initializeApp);

// También ejecutar si el DOM ya está cargado (por si acaso)
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initializeApp);
} else {
    initializeApp();
}