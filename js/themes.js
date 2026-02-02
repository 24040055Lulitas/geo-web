// Sistema de Temas Personalizables
class ThemeManager {
    constructor() {
        this.themes = {
            dark: {
                name: 'Oscuro (Predeterminado)',
                icon: '🌙',
                colors: {
                    '--primary-color': '#00d9ff',
                    '--secondary-color': '#00ffb3',
                    '--accent-color': '#ff6b6b',
                    '--dark-bg': '#0a1929',
                    '--darker-bg': '#051018',
                    '--card-bg': 'rgba(15, 30, 50, 0.8)',
                    '--text-light': '#e0e0e0',
                    '--text-dark': '#a0a0a0'
                },
                gradient: 'radial-gradient(ellipse at bottom, #1b2735 0%, #090a0f 100%)',
                mapStyle: 'https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png'
            },
            neon: {
                name: 'Neón Cyberpunk',
                icon: '⚡',
                colors: {
                    '--primary-color': '#ff00ff',
                    '--secondary-color': '#00ffff',
                    '--accent-color': '#ffff00',
                    '--dark-bg': '#0d0221',
                    '--darker-bg': '#050014',
                    '--card-bg': 'rgba(13, 2, 33, 0.9)',
                    '--text-light': '#ffffff',
                    '--text-dark': '#b794f6'
                },
                gradient: 'radial-gradient(ellipse at bottom, #1a0b2e 0%, #0d0221 100%)',
                mapStyle: 'https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png'
            },
            ocean: {
                name: 'Océano Profundo',
                icon: '🌊',
                colors: {
                    '--primary-color': '#00d4ff',
                    '--secondary-color': '#0095ff',
                    '--accent-color': '#4dd0e1',
                    '--dark-bg': '#001f3f',
                    '--darker-bg': '#001529',
                    '--card-bg': 'rgba(0, 31, 63, 0.85)',
                    '--text-light': '#e3f2fd',
                    '--text-dark': '#81d4fa'
                },
                gradient: 'radial-gradient(ellipse at bottom, #003d5c 0%, #001f3f 100%)',
                mapStyle: 'https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png'
            },
            sunset: {
                name: 'Atardecer',
                icon: '🌅',
                colors: {
                    '--primary-color': '#ff6b35',
                    '--secondary-color': '#f7931e',
                    '--accent-color': '#ff4e50',
                    '--dark-bg': '#2d1b2e',
                    '--darker-bg': '#1a0f1b',
                    '--card-bg': 'rgba(45, 27, 46, 0.85)',
                    '--text-light': '#fff0e8',
                    '--text-dark': '#ffb88c'
                },
                gradient: 'radial-gradient(ellipse at bottom, #4a2545 0%, #2d1b2e 100%)',
                mapStyle: 'https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png'
            },
            forest: {
                name: 'Bosque Místico',
                icon: '🌲',
                colors: {
                    '--primary-color': '#4caf50',
                    '--secondary-color': '#8bc34a',
                    '--accent-color': '#66bb6a',
                    '--dark-bg': '#1b2a1f',
                    '--darker-bg': '#0f1813',
                    '--card-bg': 'rgba(27, 42, 31, 0.85)',
                    '--text-light': '#e8f5e9',
                    '--text-dark': '#a5d6a7'
                },
                gradient: 'radial-gradient(ellipse at bottom, #2e4c34 0%, #1b2a1f 100%)',
                mapStyle: 'https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png'
            },
            light: {
                name: 'Luz del Día',
                icon: '☀️',
                colors: {
                    '--primary-color': '#2196f3',
                    '--secondary-color': '#1976d2',
                    '--accent-color': '#ff9800',
                    '--dark-bg': '#f5f5f5',
                    '--darker-bg': '#ffffff',
                    '--card-bg': 'rgba(255, 255, 255, 0.95)',
                    '--text-light': '#212121',
                    '--text-dark': '#757575'
                },
                gradient: 'linear-gradient(135deg, #e3f2fd 0%, #f5f5f5 100%)',
                mapStyle: 'https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png'
            }
        };

        this.currentTheme = localStorage.getItem('selectedTheme') || 'dark';
        this.init();
    }

    init() {
        this.createThemeSelector();
        this.applyTheme(this.currentTheme);
    }

    createThemeSelector() {
        // Crear botón flotante de temas
        const themeButton = document.createElement('div');
        themeButton.id = 'theme-toggle';
        themeButton.innerHTML = `
            <button class="theme-btn">
                <i class="fas fa-palette"></i>
                <span>Temas</span>
            </button>
        `;
        themeButton.style.cssText = `
            position: fixed;
            bottom: 30px;
            right: 30px;
            z-index: 9998;
        `;
        document.body.appendChild(themeButton);

        // Crear panel de temas
        const themePanel = document.createElement('div');
        themePanel.id = 'theme-panel';
        themePanel.innerHTML = `
            <div class="theme-panel-header">
                <h3><i class="fas fa-palette"></i> Selecciona un Tema</h3>
                <button class="close-panel"><i class="fas fa-times"></i></button>
            </div>
            <div class="theme-grid">
                ${Object.keys(this.themes).map(key => `
                    <div class="theme-option ${key === this.currentTheme ? 'active' : ''}" data-theme="${key}">
                        <div class="theme-preview" style="background: ${this.themes[key].gradient};">
                            <div class="preview-circle" style="background: ${this.themes[key].colors['--primary-color']};"></div>
                            <div class="preview-circle" style="background: ${this.themes[key].colors['--secondary-color']};"></div>
                            <div class="preview-circle" style="background: ${this.themes[key].colors['--accent-color']};"></div>
                        </div>
                        <div class="theme-info">
                            <span class="theme-icon">${this.themes[key].icon}</span>
                            <span class="theme-name">${this.themes[key].name}</span>
                        </div>
                        ${key === this.currentTheme ? '<i class="fas fa-check-circle theme-check"></i>' : ''}
                    </div>
                `).join('')}
            </div>
        `;
        document.body.appendChild(themePanel);

        // Event listeners
        themeButton.querySelector('.theme-btn').addEventListener('click', () => {
            themePanel.classList.add('active');
        });

        themePanel.querySelector('.close-panel').addEventListener('click', () => {
            themePanel.classList.remove('active');
        });

        // Cerrar al hacer clic fuera
        themePanel.addEventListener('click', (e) => {
            if (e.target.id === 'theme-panel') {
                themePanel.classList.remove('active');
            }
        });

        // Seleccionar tema
        themePanel.querySelectorAll('.theme-option').forEach(option => {
            option.addEventListener('click', () => {
                const theme = option.dataset.theme;
                this.changeTheme(theme);
                themePanel.classList.remove('active');
            });
        });
    }

    changeTheme(themeName) {
        if (!this.themes[themeName]) return;

        this.currentTheme = themeName;
        localStorage.setItem('selectedTheme', themeName);
        this.applyTheme(themeName);

        // Actualizar UI del selector
        document.querySelectorAll('.theme-option').forEach(option => {
            option.classList.remove('active');
            const check = option.querySelector('.theme-check');
            if (check) check.remove();
        });

        const activeOption = document.querySelector(`[data-theme="${themeName}"]`);
        if (activeOption) {
            activeOption.classList.add('active');
            activeOption.innerHTML += '<i class="fas fa-check-circle theme-check"></i>';
        }

        // Actualizar mapa si existe
        if (window.geoMap && window.geoMap.map) {
            this.updateMapStyle(themeName);
        }

        // Animación de cambio
        this.showThemeChangeAnimation(themeName);
    }

    applyTheme(themeName) {
        const theme = this.themes[themeName];
        const root = document.documentElement;

        // Aplicar colores
        Object.keys(theme.colors).forEach(key => {
            root.style.setProperty(key, theme.colors[key]);
        });

        // Aplicar gradiente de fondo
        const particles = document.getElementById('particles');
        if (particles) {
            particles.style.background = theme.gradient;
        }

        // Ajustes específicos para tema claro
        if (themeName === 'light') {
            document.body.style.color = '#212121';
            // Invertir algunos iconos
            document.querySelectorAll('.hero-icon, .card-icon').forEach(icon => {
                icon.style.filter = 'brightness(0.8)';
            });
        } else {
            document.body.style.color = '#e0e0e0';
            document.querySelectorAll('.hero-icon, .card-icon').forEach(icon => {
                icon.style.filter = 'none';
            });
        }
    }

    updateMapStyle(themeName) {
        const theme = this.themes[themeName];
        
        // Eliminar capa actual
        geoMap.map.eachLayer((layer) => {
            if (layer instanceof L.TileLayer) {
                geoMap.map.removeLayer(layer);
            }
        });

        // Agregar nueva capa
        L.tileLayer(theme.mapStyle, {
            attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors &copy; <a href="https://carto.com/attributions">CARTO</a>',
            subdomains: 'abcd',
            maxZoom: 19
        }).addTo(geoMap.map);
    }

    showThemeChangeAnimation(themeName) {
        const theme = this.themes[themeName];
        const overlay = document.createElement('div');
        overlay.style.cssText = `
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            background: ${theme.gradient};
            z-index: 99999;
            display: flex;
            justify-content: center;
            align-items: center;
            animation: fadeInOut 1s ease;
            pointer-events: none;
        `;
        overlay.innerHTML = `
            <div style="text-align: center; color: ${theme.colors['--text-light']};">
                <div style="font-size: 5rem; margin-bottom: 1rem;">${theme.icon}</div>
                <h2 style="font-size: 2rem; font-weight: 700;">${theme.name}</h2>
            </div>
        `;
        document.body.appendChild(overlay);

        setTimeout(() => overlay.remove(), 1000);
    }
}

// Estilos del selector de temas
const themeStyles = document.createElement('style');
themeStyles.textContent = `
    .theme-btn {
        background: var(--gradient-2);
        border: none;
        padding: 1rem 1.5rem;
        border-radius: 50px;
        color: var(--darker-bg);
        font-weight: 700;
        font-size: 1rem;
        cursor: pointer;
        box-shadow: 0 10px 30px rgba(0, 217, 255, 0.3);
        transition: all 0.3s ease;
        display: flex;
        align-items: center;
        gap: 0.5rem;
    }

    .theme-btn:hover {
        transform: translateY(-5px);
        box-shadow: 0 15px 40px rgba(0, 217, 255, 0.5);
    }

    .theme-btn i {
        font-size: 1.2rem;
    }

    #theme-panel {
        position: fixed;
        top: 0;
        right: -500px;
        width: 450px;
        height: 100vh;
        background: var(--card-bg);
        backdrop-filter: blur(20px);
        border-left: 2px solid var(--primary-color);
        z-index: 9999;
        transition: right 0.4s cubic-bezier(0.68, -0.55, 0.265, 1.55);
        overflow-y: auto;
        box-shadow: -10px 0 50px rgba(0, 0, 0, 0.5);
    }

    #theme-panel.active {
        right: 0;
    }

    .theme-panel-header {
        padding: 2rem;
        background: var(--darker-bg);
        border-bottom: 1px solid var(--primary-color);
        display: flex;
        justify-content: space-between;
        align-items: center;
        position: sticky;
        top: 0;
        z-index: 10;
    }

    .theme-panel-header h3 {
        color: var(--primary-color);
        font-size: 1.5rem;
        margin: 0;
        display: flex;
        align-items: center;
        gap: 0.5rem;
    }

    .close-panel {
        background: transparent;
        border: 2px solid var(--primary-color);
        color: var(--primary-color);
        width: 40px;
        height: 40px;
        border-radius: 50%;
        cursor: pointer;
        transition: all 0.3s ease;
        font-size: 1.2rem;
    }

    .close-panel:hover {
        background: var(--primary-color);
        color: var(--darker-bg);
        transform: rotate(90deg);
    }

    .theme-grid {
        padding: 2rem;
        display: grid;
        gap: 1.5rem;
    }

    .theme-option {
        background: var(--darker-bg);
        border-radius: 15px;
        padding: 1rem;
        cursor: pointer;
        transition: all 0.3s ease;
        border: 2px solid transparent;
        position: relative;
        overflow: hidden;
    }

    .theme-option:hover {
        transform: translateX(-10px);
        border-color: var(--primary-color);
        box-shadow: 0 10px 30px rgba(0, 217, 255, 0.2);
    }

    .theme-option.active {
        border-color: var(--secondary-color);
        background: rgba(0, 217, 255, 0.05);
    }

    .theme-preview {
        height: 80px;
        border-radius: 10px;
        display: flex;
        justify-content: center;
        align-items: center;
        gap: 0.5rem;
        margin-bottom: 1rem;
        position: relative;
        overflow: hidden;
    }

    .preview-circle {
        width: 30px;
        height: 30px;
        border-radius: 50%;
        box-shadow: 0 5px 15px rgba(0, 0, 0, 0.3);
        animation: float 3s ease-in-out infinite;
    }

    .preview-circle:nth-child(2) {
        animation-delay: 0.5s;
    }

    .preview-circle:nth-child(3) {
        animation-delay: 1s;
    }

    .theme-info {
        display: flex;
        align-items: center;
        gap: 0.8rem;
    }

    .theme-icon {
        font-size: 2rem;
    }

    .theme-name {
        font-size: 1.1rem;
        font-weight: 600;
        color: var(--text-light);
    }

    .theme-check {
        position: absolute;
        top: 1rem;
        right: 1rem;
        color: var(--secondary-color);
        font-size: 1.5rem;
        animation: checkPop 0.3s cubic-bezier(0.68, -0.55, 0.265, 1.55);
    }

    @keyframes checkPop {
        0% {
            transform: scale(0) rotate(0deg);
        }
        50% {
            transform: scale(1.2) rotate(180deg);
        }
        100% {
            transform: scale(1) rotate(360deg);
        }
    }

    @keyframes fadeInOut {
        0%, 100% {
            opacity: 0;
        }
        50% {
            opacity: 1;
        }
    }

    /* Responsive */
    @media (max-width: 768px) {
        #theme-panel {
            width: 100%;
            right: -100%;
        }

        #theme-toggle {
            bottom: 20px;
            right: 20px;
        }

        .theme-btn {
            padding: 0.8rem 1.2rem;
            font-size: 0.9rem;
        }

        .theme-btn span {
            display: none;
        }
    }

    /* Scrollbar para el panel */
    #theme-panel::-webkit-scrollbar {
        width: 8px;
    }

    #theme-panel::-webkit-scrollbar-track {
        background: var(--darker-bg);
    }

    #theme-panel::-webkit-scrollbar-thumb {
        background: var(--primary-color);
        border-radius: 4px;
    }
`;
document.head.appendChild(themeStyles);

// Inicializar el gestor de temas cuando el DOM esté listo
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => {
        window.themeManager = new ThemeManager();
    });
} else {
    window.themeManager = new ThemeManager();
}