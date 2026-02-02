// Router y controlador principal de la aplicación
class App {
    constructor() {
        this.currentRoute = 'home';
        this.routes = {
            'home': content.home,
            'que-es': content.queEs,
            'tipos': content.tipos,
            'aplicaciones': content.aplicaciones,
            'api': content.api,
            'clave-api': content.claveApi,
            'demo': content.demo
        };
        this.init();
    }

    init() {
        // Event listeners para navegación
        this.setupNavigation();
        
        // Cargar ruta inicial
        this.loadInitialRoute();

        // Manejar navegación del navegador (botones atrás/adelante)
        window.addEventListener('popstate', () => {
            this.loadRouteFromHash();
        });

        // Scroll suave
        this.setupSmoothScroll();

        // Hamburger menu para móvil
        this.setupMobileMenu();

        // Efecto de navbar al hacer scroll
        this.setupNavbarScroll();
    }

    setupNavigation() {
        const navLinks = document.querySelectorAll('.nav-link');
        const logo = document.querySelector('.logo');

        // Logo lleva a home
        logo.addEventListener('click', (e) => {
            e.preventDefault();
            this.navigate('home');
        });

        // Links de navegación
        navLinks.forEach(link => {
            link.addEventListener('click', (e) => {
                e.preventDefault();
                const route = link.getAttribute('href').substring(1); // Remover #
                this.navigate(route);
                
                // Cerrar menú móvil si está abierto
                const navMenu = document.querySelector('.nav-menu');
                navMenu.classList.remove('active');
            });
        });
    }

    navigate(route) {
        // Actualizar hash de URL
        window.location.hash = route;
        
        // Actualizar estado activo en navegación
        this.updateActiveNav(route);
        
        // Cargar contenido
        this.loadRoute(route);
        
        // Scroll al top con animación suave
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }

    loadInitialRoute() {
        const hash = window.location.hash.substring(1);
        const route = hash || 'home';
        this.navigate(route);
    }

    loadRouteFromHash() {
        const hash = window.location.hash.substring(1);
        const route = hash || 'home';
        this.updateActiveNav(route);
        this.loadRoute(route);
    }

    loadRoute(route) {
        const appContainer = document.getElementById('app');
        
        // Verificar que la ruta existe
        if (!this.routes[route]) {
            route = 'home';
        }

        // Animación de salida
        appContainer.style.opacity = '0';
        appContainer.style.transform = 'translateY(20px)';

        setTimeout(() => {
            // Renderizar contenido
            appContainer.innerHTML = this.routes[route].render();
            
            // Si es la ruta demo, inicializar el mapa
            if (route === 'demo') {
                setTimeout(() => {
                    geoMap.initMap();
                }, 100);
            }

            // Animación de entrada
            setTimeout(() => {
                appContainer.style.transition = 'all 0.5s ease';
                appContainer.style.opacity = '1';
                appContainer.style.transform = 'translateY(0)';
            }, 50);

            this.currentRoute = route;
        }, 300);
    }

    updateActiveNav(route) {
        // Remover clase active de todos los links
        document.querySelectorAll('.nav-link').forEach(link => {
            link.classList.remove('active');
        });

        // Agregar clase active al link correspondiente
        const activeLink = document.querySelector(`a[href="#${route}"]`);
        if (activeLink) {
            activeLink.classList.add('active');
        }
    }

    setupSmoothScroll() {
        // Agregar comportamiento de scroll suave
        document.documentElement.style.scrollBehavior = 'smooth';
    }

    setupMobileMenu() {
        const hamburger = document.querySelector('.hamburger');
        const navMenu = document.querySelector('.nav-menu');

        hamburger.addEventListener('click', () => {
            navMenu.classList.toggle('active');
            hamburger.classList.toggle('active');
            
            // Animar hamburger
            const spans = hamburger.querySelectorAll('span');
            if (hamburger.classList.contains('active')) {
                spans[0].style.transform = 'rotate(45deg) translate(5px, 5px)';
                spans[1].style.opacity = '0';
                spans[2].style.transform = 'rotate(-45deg) translate(7px, -6px)';
            } else {
                spans[0].style.transform = 'none';
                spans[1].style.opacity = '1';
                spans[2].style.transform = 'none';
            }
        });

        // Cerrar menú al hacer clic fuera
        document.addEventListener('click', (e) => {
            if (!hamburger.contains(e.target) && !navMenu.contains(e.target)) {
                navMenu.classList.remove('active');
                hamburger.classList.remove('active');
                
                const spans = hamburger.querySelectorAll('span');
                spans[0].style.transform = 'none';
                spans[1].style.opacity = '1';
                spans[2].style.transform = 'none';
            }
        });
    }

    setupNavbarScroll() {
        const navbar = document.getElementById('navbar');
        let lastScroll = 0;

        window.addEventListener('scroll', () => {
            const currentScroll = window.pageYOffset;

            if (currentScroll > 100) {
                navbar.classList.add('scrolled');
            } else {
                navbar.classList.remove('scrolled');
            }

            lastScroll = currentScroll;
        });
    }
}

// Inicializar aplicación cuando el DOM esté listo
document.addEventListener('DOMContentLoaded', () => {
    // Crear partículas adicionales animadas
    createParticles();
    
    // Inicializar aplicación
    new App();
    
    // Mostrar mensaje de bienvenida
    setTimeout(() => {
        showWelcomeMessage();
    }, 500);

    // Solicitar permiso de geolocalización automáticamente
    setTimeout(() => {
        requestLocationPermission();
    }, 1500);
});

// Función para solicitar permiso de ubicación al inicio
function requestLocationPermission() {
    if ('geolocation' in navigator) {
        // Verificar si ya hay permiso concedido
        if (navigator.permissions) {
            navigator.permissions.query({ name: 'geolocation' }).then((result) => {
                if (result.state === 'prompt') {
                    // Solo preguntar si no se ha respondido antes
                    showLocationPrompt();
                } else if (result.state === 'granted') {
                    console.log('✅ Permiso de ubicación ya concedido');
                }
            }).catch(() => {
                // Si no soporta permissions API, mostrar prompt directamente
                showLocationPrompt();
            });
        } else {
            // Fallback para navegadores sin Permissions API
            showLocationPrompt();
        }
    }
}

function showLocationPrompt() {
    navigator.geolocation.getCurrentPosition(
        (position) => {
            console.log('✅ Permiso de ubicación concedido');
            // Guardar que ya se concedió permiso
            localStorage.setItem('location_permission', 'granted');
        },
        (error) => {
            if (error.code === error.PERMISSION_DENIED) {
                console.log('❌ Permiso de ubicación denegado');
                showLocationDeniedMessage();
            }
        },
        {
            enableHighAccuracy: false,
            timeout: 5000,
            maximumAge: Infinity
        }
    );
}

function showLocationDeniedMessage() {
    const message = document.createElement('div');
    message.style.cssText = `
        position: fixed;
        bottom: 20px;
        left: 50%;
        transform: translateX(-50%);
        background: rgba(255, 107, 107, 0.95);
        color: #fff;
        padding: 1rem 2rem;
        border-radius: 15px;
        font-weight: 600;
        z-index: 99999;
        box-shadow: 0 10px 30px rgba(0, 0, 0, 0.3);
        animation: slideUp 0.5s ease;
        max-width: 90%;
        text-align: center;
    `;
    message.innerHTML = `
        <i class="fas fa-exclamation-triangle"></i>
        Permiso de ubicación denegado. Algunas funciones pueden no estar disponibles.
        <br><small>Puedes habilitarlo en la configuración de tu navegador</small>
    `;
    document.body.appendChild(message);

    setTimeout(() => {
        message.style.animation = 'slideDown 0.5s ease';
        setTimeout(() => message.remove(), 500);
    }, 5000);
}

// Función para crear partículas adicionales
function createParticles() {
    const particles = document.getElementById('particles');
    
    // Crear círculos flotantes grandes
    for (let i = 0; i < 5; i++) {
        const circle = document.createElement('div');
        circle.style.cssText = `
            position: absolute;
            width: ${Math.random() * 300 + 100}px;
            height: ${Math.random() * 300 + 100}px;
            border-radius: 50%;
            background: radial-gradient(circle, rgba(0, 217, 255, 0.05), transparent);
            top: ${Math.random() * 100}%;
            left: ${Math.random() * 100}%;
            animation: float ${Math.random() * 20 + 15}s ease-in-out infinite;
            animation-delay: ${Math.random() * 5}s;
        `;
        particles.appendChild(circle);
    }
}

// Mensaje de bienvenida
function showWelcomeMessage() {
    const welcome = document.createElement('div');
    welcome.style.cssText = `
        position: fixed;
        top: 50%;
        left: 50%;
        transform: translate(-50%, -50%);
        background: linear-gradient(135deg, rgba(0, 217, 255, 0.95), rgba(0, 255, 179, 0.95));
        color: #051018;
        padding: 2rem 3rem;
        border-radius: 20px;
        font-size: 1.5rem;
        font-weight: 700;
        z-index: 10000;
        box-shadow: 0 20px 60px rgba(0, 217, 255, 0.4);
        animation: popIn 0.5s cubic-bezier(0.68, -0.55, 0.265, 1.55);
        text-align: center;
    `;
    welcome.innerHTML = `
        <i class="fas fa-globe" style="font-size: 3rem; display: block; margin-bottom: 1rem;"></i>
        ¡Bienvenido a GeoLoc!
        <div style="font-size: 1rem; font-weight: 400; margin-top: 0.5rem;">
            Explora el mundo de la geolocalización
        </div>
    `;
    document.body.appendChild(welcome);

    setTimeout(() => {
        welcome.style.animation = 'popOut 0.5s ease';
        setTimeout(() => welcome.remove(), 500);
    }, 2500);
}

// Agregar animaciones CSS adicionales
const additionalStyles = document.createElement('style');
additionalStyles.textContent = `
    @keyframes float {
        0%, 100% {
            transform: translate(0, 0) scale(1);
            opacity: 0.3;
        }
        25% {
            transform: translate(50px, -50px) scale(1.1);
            opacity: 0.5;
        }
        50% {
            transform: translate(-30px, -100px) scale(0.9);
            opacity: 0.4;
        }
        75% {
            transform: translate(-80px, -50px) scale(1.05);
            opacity: 0.45;
        }
    }

    @keyframes popIn {
        0% {
            transform: translate(-50%, -50%) scale(0);
            opacity: 0;
        }
        100% {
            transform: translate(-50%, -50%) scale(1);
            opacity: 1;
        }
    }

    @keyframes popOut {
        0% {
            transform: translate(-50%, -50%) scale(1);
            opacity: 1;
        }
        100% {
            transform: translate(-50%, -50%) scale(0);
            opacity: 0;
        }
    }

    /* Transiciones suaves para el contenido */
    #app {
        transition: all 0.3s ease;
    }

    /* Mejoras visuales para inputs */
    input:focus {
        outline: none;
        border-color: var(--primary-color) !important;
        box-shadow: 0 0 0 3px rgba(0, 217, 255, 0.1);
    }

    /* Hover effects para cards */
    .card {
        position: relative;
        overflow: hidden;
    }

    .card::before {
        content: '';
        position: absolute;
        top: 0;
        left: -100%;
        width: 100%;
        height: 100%;
        background: linear-gradient(90deg, transparent, rgba(0, 217, 255, 0.1), transparent);
        transition: left 0.5s;
    }

    .card:hover::before {
        left: 100%;
    }

    /* Botones con efecto ripple */
    button, .btn {
        position: relative;
        overflow: hidden;
    }

    button::after, .btn::after {
        content: '';
        position: absolute;
        top: 50%;
        left: 50%;
        width: 0;
        height: 0;
        border-radius: 50%;
        background: rgba(255, 255, 255, 0.3);
        transform: translate(-50%, -50%);
        transition: width 0.6s, height 0.6s;
    }

    button:active::after, .btn:active::after {
        width: 300px;
        height: 300px;
    }

    /* Scrollbar personalizado */
    ::-webkit-scrollbar {
        width: 12px;
    }

    ::-webkit-scrollbar-track {
        background: var(--darker-bg);
    }

    ::-webkit-scrollbar-thumb {
        background: var(--primary-color);
        border-radius: 6px;
    }

    ::-webkit-scrollbar-thumb:hover {
        background: var(--secondary-color);
    }

    /* Animación de código */
    .code-block pre {
        animation: fadeInCode 1s ease;
    }

    @keyframes fadeInCode {
        from {
            opacity: 0;
            transform: translateX(-20px);
        }
        to {
            opacity: 1;
            transform: translateX(0);
        }
    }

    @keyframes slideUp {
        from {
            opacity: 0;
            transform: translateX(-50%) translateY(20px);
        }
        to {
            opacity: 1;
            transform: translateX(-50%) translateY(0);
        }
    }

    @keyframes slideDown {
        from {
            opacity: 1;
            transform: translateX(-50%) translateY(0);
        }
        to {
            opacity: 0;
            transform: translateX(-50%) translateY(20px);
        }
    }

    /* Loading spinner mejorado */
    .loading {
        border-width: 4px;
    }

    /* Tooltips */
    [data-tooltip] {
        position: relative;
        cursor: help;
    }

    [data-tooltip]::before {
        content: attr(data-tooltip);
        position: absolute;
        bottom: 100%;
        left: 50%;
        transform: translateX(-50%);
        padding: 0.5rem 1rem;
        background: var(--primary-color);
        color: var(--darker-bg);
        border-radius: 5px;
        font-size: 0.85rem;
        white-space: nowrap;
        opacity: 0;
        pointer-events: none;
        transition: opacity 0.3s;
        margin-bottom: 5px;
    }

    [data-tooltip]:hover::before {
        opacity: 1;
    }
`;
document.head.appendChild(additionalStyles);

// Easter egg: Konami code
let konamiCode = [];
const konamiSequence = ['ArrowUp', 'ArrowUp', 'ArrowDown', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'ArrowLeft', 'ArrowRight', 'b', 'a'];

document.addEventListener('keydown', (e) => {
    konamiCode.push(e.key);
    konamiCode = konamiCode.slice(-10);

    if (konamiCode.join(',') === konamiSequence.join(',')) {
        activateEasterEgg();
    }
});

function activateEasterEgg() {
    document.body.style.animation = 'rainbow 2s linear infinite';
    
    const style = document.createElement('style');
    style.textContent = `
        @keyframes rainbow {
            0% { filter: hue-rotate(0deg); }
            100% { filter: hue-rotate(360deg); }
        }
    `;
    document.head.appendChild(style);

    setTimeout(() => {
        document.body.style.animation = '';
        style.remove();
    }, 5000);

    const msg = document.createElement('div');
    msg.textContent = '🎉 ¡Código Konami activado! 🎉';
    msg.style.cssText = `
        position: fixed;
        top: 50%;
        left: 50%;
        transform: translate(-50%, -50%);
        background: var(--gradient-2);
        color: var(--darker-bg);
        padding: 2rem;
        border-radius: 20px;
        font-size: 2rem;
        font-weight: 800;
        z-index: 99999;
        box-shadow: 0 20px 60px rgba(0, 217, 255, 0.5);
    `;
    document.body.appendChild(msg);

    setTimeout(() => msg.remove(), 3000);
}