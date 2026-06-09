// 1. Inicializa Supabase (Usa TUS credenciales reales aquí)
const supabaseUrl = 'https://nxtycslywwzijebhcnyw.supabase.co';
const supabaseKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Im54dHljc2x5d3d6aWplYmhjbnl3Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3Nzg0MjE1NzksImV4cCI6MjA5Mzk5NzU3OX0.qp6f4FViYBX17INHRMY4oAONmpPw2udSUF434nRvWHg';
const _supabase = supabase.createClient(supabaseUrl, supabaseKey);

// 2. Capturamos el formulario
const formulario = document.getElementById('formulario-registro');
const mensajeFeedback = document.getElementById('mensaje-feedback');

// 3. Evento al enviar el formulario
formulario.addEventListener('submit', async function (evento) {
    evento.preventDefault(); // Evita que la página se recargue

    // Cambiamos el texto del botón para dar feedback visual
    const boton = formulario.querySelector('button');
    boton.textContent = 'Enviando...';

    // Obtenemos los valores de los inputs
    const nombre = document.getElementById('nombre_completo').value;
    const whatsapp = document.getElementById('telefono_whatsapp').value;

    try {
        // Hacemos el INSERT a la tabla 'miembros'
        const { data, error } = await _supabase
            .from('miembros')
            .insert([
                {
                    nombre_completo: nombre,
                    telefono_whatsapp: whatsapp,
                    estado_membresia: 'lead_pendiente' // Marcado como prospecto
                }
            ]);

        if (error) throw error;

        // Éxito: Limpiamos el formulario y avisamos al usuario
        formulario.reset();
        mensajeFeedback.textContent = '¡Registro exitoso! Te contactaremos por WhatsApp.';
        mensajeFeedback.style.color = '#00f3ff'; // Azul neón
        boton.textContent = 'Entrar a la Arena';

    } catch (error) {
        console.error("Error al registrar:", error.message);
        mensajeFeedback.textContent = 'Hubo un error de conexión. Intenta de nuevo.';
        mensajeFeedback.style.color = '#ff007f'; // Rosa neón
        boton.textContent = 'Entrar a la Arena';
    }
});

// --- Lógica del Preloader (Intro Video) ---
const introScreen = document.getElementById('intro-screen');
const introVideo = document.getElementById('intro-video');

if (introScreen && introVideo) {
    // Función para ocultar la introducción
    const ocultarIntro = () => {
        introScreen.classList.add('intro-oculto');
    };

    // Cuando el video termina nativamente
    introVideo.addEventListener('ended', ocultarIntro);

    // Fallback de seguridad: 8 segundos máximo por si falla el autoplay
    setTimeout(ocultarIntro, 8000);
}

/**
 * ==========================================
 * LÓGICA DEL MENÚ BENTO (MODAL PURO)
 * ==========================================
 * Controla la apertura y cierre del menú tipo modal,
 * permitiendo al usuario interactuar libremente con 
 * su contenido interno (formularios, enlaces) sin 
 * cierres inesperados.
 */
document.addEventListener('DOMContentLoaded', () => {
    // 1. Referencias a los nodos del DOM
    const btnHamburguesa = document.getElementById('btn-hamburguesa');
    const bentoMenu = document.getElementById('bento-menu');

    // Verificamos que los elementos existan antes de asignar eventos
    if (btnHamburguesa && bentoMenu) {
        
        // 2. Manejador del evento de clic principal
        btnHamburguesa.addEventListener('click', (e) => {
            // Prevenimos cualquier comportamiento por defecto si el botón es un enlace o está en un form
            e.preventDefault(); 
            
            // Si el about menu está abierto, lo cerramos
            const aboutMenu = document.getElementById('about-menu');
            if (aboutMenu && aboutMenu.classList.contains('bento-activo')) {
                aboutMenu.classList.remove('bento-activo');
            }

            // Alternamos el estado activo del contenedor del menú
            bentoMenu.classList.toggle('bento-activo');

            // 3. Verificamos el estado actual para actualizar el texto dinámicamente
            const isActivo = bentoMenu.classList.contains('bento-activo');
            
            if (isActivo) {
                btnHamburguesa.textContent = 'CERRAR';
            } else {
                btnHamburguesa.textContent = 'MENÚ / DATA';
            }
        });

    } else {
        console.warn('Advertencia UI: Los identificadores #btn-hamburguesa o #bento-menu no se encontraron en el documento.');
    }

    // Lógica para la mascota (Acerca de Nosotros)
    const btnMascota = document.querySelector('.nav-mascot');
    const aboutMenu = document.getElementById('about-menu');

    if (btnMascota && aboutMenu) {
        btnMascota.addEventListener('click', () => {
            // Si el menu data está abierto, lo cerramos
            if (bentoMenu && bentoMenu.classList.contains('bento-activo')) {
                bentoMenu.classList.remove('bento-activo');
                if (btnHamburguesa) btnHamburguesa.textContent = 'MENÚ / DATA';
            }

            // Alternamos el estado del about menu
            aboutMenu.classList.toggle('bento-activo');
        });
    }
});

/**
 * ==========================================
 * LÓGICA DEL PANEL LATERAL DE CONSOLAS
 * ==========================================
 */
document.addEventListener('DOMContentLoaded', () => {
    // 1. Pestañas Principales (Marcas)
    const mainTabs = document.querySelectorAll('#main-tabs li');
    const brandContents = document.querySelectorAll('.brand-content');

    mainTabs.forEach(tab => {
        tab.addEventListener('click', () => {
            // Remover active de todas las pestañas
            mainTabs.forEach(t => t.classList.remove('active'));
            // Añadir active a la clicada
            tab.classList.add('active');

            // Ocultar todos los contenidos de marcas (Sidebar)
            brandContents.forEach(content => content.classList.remove('active'));
            
            // Mostrar el contenido correspondiente (Sidebar)
            const targetId = tab.getAttribute('data-target');
            document.getElementById(targetId).classList.add('active');

            // --- LÓGICA DE SECCIONADO BENTO CENTRAL ---
            // Ocultar todos los contenedores principales de marca
            document.querySelectorAll('.bento-brand-container').forEach(bento => {
                bento.classList.remove('active');
                bento.classList.add('hidden');
            });
            
            // Mostrar el contenedor Bento de la marca clickeada
            const targetBento = document.getElementById('bento-' + targetId);
            if (targetBento) {
                targetBento.classList.remove('hidden');
                targetBento.classList.add('active');
                
                // Al cambiar de marca principal, asegúrate de activar su primera sub-pestaña y sub-sección
                const firstSubGrid = targetBento.querySelector('.bento-grid-console');
                if (firstSubGrid) {
                    // Ocultar todas las sub-secciones por seguridad
                    targetBento.querySelectorAll('.bento-grid-console').forEach(sub => {
                        sub.classList.remove('active');
                        sub.classList.add('hidden');
                    });
                    // Mostrar la primera
                    firstSubGrid.classList.remove('hidden');
                    firstSubGrid.classList.add('active');
                }
            }
        });
    });

    // 2. Sub-pestañas (Consolas)
    const subTabs = document.querySelectorAll('.sub-tab');
    
    subTabs.forEach(tab => {
        tab.addEventListener('click', () => {
            // Encontrar el contenedor de marca padre para no afectar a otras marcas
            const parentBrand = tab.closest('.brand-content');
            
            // Remover active de las sub-pestañas de ESTA marca
            parentBrand.querySelectorAll('.sub-tab').forEach(t => t.classList.remove('active'));
            // Añadir active a la clicada
            tab.classList.add('active');

            // Ocultar todos los sub-contenidos de ESTA marca (Sidebar)
            parentBrand.querySelectorAll('.sub-content').forEach(content => content.classList.remove('active'));
            
            // Mostrar el sub-contenido correspondiente (Sidebar)
            const targetId = tab.getAttribute('data-target');
            document.getElementById(targetId).classList.add('active');

            // --- LÓGICA DE SECCIONADO BENTO CENTRAL ---
            // Encontrar el contenedor Bento principal de esta marca
            const currentBrandId = parentBrand.id.replace('brand-', '');
            const bentoBrandContainer = document.getElementById('bento-brand-' + currentBrandId);
            
            if (bentoBrandContainer) {
                // Ocultar todos los sub-contenedores Bento de esta marca
                bentoBrandContainer.querySelectorAll('.bento-grid-console').forEach(bento => {
                    bento.classList.remove('active');
                    bento.classList.add('hidden');
                });
                
                // Mostrar el sub-contenedor Bento específico clickeado
                const targetBentoSub = document.getElementById('bento-sub-' + targetId);
                if (targetBentoSub) {
                    targetBentoSub.classList.remove('hidden');
                    targetBentoSub.classList.add('active');
                }
            }
        });
    });
});

/**
 * ==========================================
 * LÓGICA DE LAS TARJETAS BENTO 3D (CLICK-TO-FLIP)
 * ==========================================
 */
document.addEventListener('DOMContentLoaded', () => {
    // Event delegation o listener directo a los contenedores
    const bentoWrapper = document.querySelector('.bento-games-wrapper');
    
    if (bentoWrapper) {
        bentoWrapper.addEventListener('click', (e) => {
            // Buscar el contenedor de la tarjeta más cercano al elemento clickeado
            const cardContainer = e.target.closest('.card-container');
            
            if (cardContainer) {
                // Evitar girar si se hizo clic en un elemento interactivo interno
                if (e.target.tagName.toLowerCase() === 'a' || e.target.tagName.toLowerCase() === 'button' || e.target.tagName.toLowerCase() === 'input') {
                    return;
                }
                
                const innerCard = cardContainer.querySelector('.card-inner');
                if (innerCard) {
                    innerCard.classList.toggle('is-flipped');
                }
            }
        });
    }
});

