// Sistema de Temas Personalizables
class ThemeManager {
    constructor() {
        this.themes = {
            neon: {
                name: 'Neón Cyberpunk',
                icon: '⚡',
                colors: {
                    '--primary-color': '#a855f7',
                    '--secondary-color': '#06b6d4',
                    '--accent-color': '#f97316',
                    '--dark-bg': '#18181b',
                    '--darker-bg': '#09090b',
                    '--card-bg': 'rgba(24, 24, 27, 0.9)',
                    '--text-light': '#fafafa',
                    '--text-dark': '#c084fc'
                },
                gradient: 'radial-gradient(ellipse at bottom, #27272a 0%, #09090b 100%)'
            },
            midnight: {
                name: 'Medianoche Azul',
                icon: '🌌',
                colors: {
                    '--primary-color': '#3b7dd6',
                    '--secondary-color': '#5b9ff5',
                    '--accent-color': '#7eb8ff',
                    '--dark-bg': '#0d1117',
                    '--darker-bg': '#010409',
                    '--card-bg': 'rgba(13, 17, 23, 0.85)',
                    '--text-light': '#e6edf3',
                    '--text-dark': '#7d8590'
                },
                gradient: 'radial-gradient(ellipse at bottom, #161b22 0%, #010409 100%)'
            },
            monochrome: {
                name: 'Blanco y Negro',
                icon: '⚪',
                colors: {
                    '--primary-color': '#ffffff',
                    '--secondary-color': '#d4d4d8',
                    '--accent-color': '#a1a1aa',
                    '--dark-bg': '#18181b',
                    '--darker-bg': '#09090b',
                    '--card-bg': 'rgba(24, 24, 27, 0.85)',
                    '--text-light': '#fafafa',
                    '--text-dark': '#a1a1aa'
                },
                gradient: 'radial-gradient(ellipse at bottom, #27272a 0%, #09090b 100%)'
            },
            sepia: {
                name: 'Sepia Vintage',
                icon: '📻',
                colors: {
                    '--primary-color': '#d4a574',
                    '--secondary-color': '#b8956a',
                    '--accent-color': '#9c8260',
                    '--dark-bg': '#1a1410',
                    '--darker-bg': '#0d0a08',
                    '--card-bg': 'rgba(26, 20, 16, 0.85)',
                    '--text-light': '#e8dfd6',
                    '--text-dark': '#9c8260'
                },
                gradient: 'radial-gradient(ellipse at bottom, #2d2419 0%, #0d0a08 100%)'
            },
            slate: {
                name: 'Gris Minimalista',
                icon: '🎨',
                colors: {
                    '--primary-color': '#64748b',
                    '--secondary-color': '#94a3b8',
                    '--accent-color': '#cbd5e1',
                    '--dark-bg': '#1e293b',
                    '--darker-bg': '#0f172a',
                    '--card-bg': 'rgba(30, 41, 59, 0.85)',
                    '--text-light': '#f1f5f9',
                    '--text-dark': '#94a3b8'
                },
                gradient: 'radial-gradient(ellipse at bottom, #334155 0%, #0f172a 100%)'
            }
        };

        this.currentTheme = localStorage.getItem('selectedTheme') || 'neon';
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
            top: 90px;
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

        // Ajustes para mejor legibilidad
        document.body.style.color = '#e0e0e0';
        document.querySelectorAll('.hero-icon, .card-icon').forEach(icon => {
            icon.style.filter = 'none';
        });
    }

    updateMapStyle(themeName) {
        // Obtener capa preferida guardada o usar dark por defecto
        const preferredLayer = localStorage.getItem('preferred_map_layer') || 'dark';
        
        if (window.geoMap && window.geoMap.map) {
            // Cambiar a la capa preferida del usuario
            geoMap.changeMapLayer(preferredLayer);
        }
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
            top: 80px;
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