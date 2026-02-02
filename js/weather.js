// Sistema de Información del Clima
class WeatherManager {
    constructor() {
        // API Key de OpenWeatherMap (demo - en producción debe estar en backend)
        // Esta es una key pública de demo, reemplazar con tu propia key
        this.apiKey = ''; // Los usuarios pueden obtener una gratis en openweathermap.org
        this.usePublicAPI = true; // Usar API pública alternativa
        this.weatherData = null;
        this.init();
    }

    init() {
        this.createWeatherWidget();
    }

    createWeatherWidget() {
        // Crear widget flotante del clima
        const weatherWidget = document.createElement('div');
        weatherWidget.id = 'weather-widget';
        weatherWidget.innerHTML = `
            <div class="weather-widget-content">
                <div class="weather-icon-container">
                    <i class="fas fa-cloud-sun weather-main-icon"></i>
                </div>
                <div class="weather-info">
                    <div class="weather-temp">--°C</div>
                    <div class="weather-condition">Cargando...</div>
                    <div class="weather-location">
                        <i class="fas fa-map-marker-alt"></i>
                        <span>---</span>
                    </div>
                </div>
                <div class="weather-controls">
                    <button class="minimize-weather" onclick="weatherManager.toggleMinimize()" title="Minimizar">
                        <i class="fas fa-chevron-down"></i>
                    </button>
                    <button class="close-weather" onclick="weatherManager.hideWidget()" title="Cerrar">
                        <i class="fas fa-times"></i>
                    </button>
                </div>
            </div>
            <div class="weather-details">
                <div class="weather-detail-item">
                    <i class="fas fa-tint"></i>
                    <span class="detail-label">Humedad</span>
                    <span class="detail-value" id="humidity-value">--%</span>
                </div>
                <div class="weather-detail-item">
                    <i class="fas fa-wind"></i>
                    <span class="detail-label">Viento</span>
                    <span class="detail-value" id="wind-value">-- km/h</span>
                </div>
                <div class="weather-detail-item">
                    <i class="fas fa-eye"></i>
                    <span class="detail-label">Visibilidad</span>
                    <span class="detail-value" id="visibility-value">-- km</span>
                </div>
                <div class="weather-detail-item">
                    <i class="fas fa-compress-arrows-alt"></i>
                    <span class="detail-label">Presión</span>
                    <span class="detail-value" id="pressure-value">-- hPa</span>
                </div>
            </div>
            <div class="weather-footer">
                <button class="refresh-weather" onclick="weatherManager.refreshWeather()">
                    <i class="fas fa-sync-alt"></i> Actualizar
                </button>
            </div>
        `;
        document.body.appendChild(weatherWidget);
    }

    toggleMinimize() {
        const widget = document.getElementById('weather-widget');
        const icon = widget.querySelector('.minimize-weather i');
        
        widget.classList.toggle('minimized');
        
        if (widget.classList.contains('minimized')) {
            icon.className = 'fas fa-chevron-up';
        } else {
            icon.className = 'fas fa-chevron-down';
        }
    }

    hideWidget() {
        const widget = document.getElementById('weather-widget');
        widget.classList.remove('active');
        widget.classList.remove('minimized'); // Reset minimizado al cerrar
        
        // Resetear icono de minimizar
        const icon = widget.querySelector('.minimize-weather i');
        if (icon) {
            icon.className = 'fas fa-chevron-down';
        }
    }

    showWidget() {
        const widget = document.getElementById('weather-widget');
        widget.classList.add('active');
    }

    async getWeatherByCoords(lat, lng, locationName = '') {
        try {
            let data;
            
            if (this.usePublicAPI) {
                // Usar Open-Meteo (API pública sin necesidad de key)
                const weatherResponse = await fetch(
                    `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lng}&current=temperature_2m,relative_humidity_2m,apparent_temperature,precipitation,weather_code,wind_speed_10m,wind_direction_10m&timezone=auto`
                );
                const weatherData = await weatherResponse.json();
                
                // Convertir a formato compatible
                data = this.convertOpenMeteoData(weatherData, locationName);
            } else if (this.apiKey) {
                // Usar OpenWeatherMap si hay API key
                const response = await fetch(
                    `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lng}&units=metric&lang=es&appid=${this.apiKey}`
                );
                data = await response.json();
            } else {
                // Datos de demostración
                data = this.getDemoWeatherData(locationName);
            }

            this.weatherData = data;
            this.updateWeatherWidget(data);
            this.showWeatherOnMap(lat, lng, data);
            
            return data;
        } catch (error) {
            console.error('Error obteniendo clima:', error);
            this.showWeatherError();
            return null;
        }
    }

    convertOpenMeteoData(openMeteoData, locationName) {
        const current = openMeteoData.current;
        const weatherCode = current.weather_code;
        
        // Mapeo de códigos WMO a iconos y descripciones
        const weatherMapping = {
            0: { icon: 'sun', desc: 'Despejado' },
            1: { icon: 'cloud-sun', desc: 'Mayormente despejado' },
            2: { icon: 'cloud-sun', desc: 'Parcialmente nublado' },
            3: { icon: 'cloud', desc: 'Nublado' },
            45: { icon: 'smog', desc: 'Neblina' },
            48: { icon: 'smog', desc: 'Niebla' },
            51: { icon: 'cloud-rain', desc: 'Llovizna ligera' },
            61: { icon: 'cloud-showers-heavy', desc: 'Lluvia ligera' },
            63: { icon: 'cloud-showers-heavy', desc: 'Lluvia moderada' },
            65: { icon: 'cloud-showers-heavy', desc: 'Lluvia intensa' },
            71: { icon: 'snowflake', desc: 'Nevada ligera' },
            80: { icon: 'cloud-rain', desc: 'Chubascos' },
            95: { icon: 'bolt', desc: 'Tormenta' }
        };

        const weather = weatherMapping[weatherCode] || { icon: 'cloud', desc: 'Nublado' };

        return {
            name: locationName || 'Ubicación',
            main: {
                temp: Math.round(current.temperature_2m),
                feels_like: Math.round(current.apparent_temperature),
                humidity: current.relative_humidity_2m,
                pressure: 1013 // Open-Meteo no provee presión en versión gratuita
            },
            weather: [{
                description: weather.desc,
                icon: weather.icon
            }],
            wind: {
                speed: Math.round(current.wind_speed_10m),
                deg: current.wind_direction_10m
            },
            visibility: 10000, // Valor por defecto
            clouds: { all: 0 }
        };
    }

    getDemoWeatherData(locationName) {
        // Datos de demostración realistas
        return {
            name: locationName || 'Tu Ubicación',
            main: {
                temp: 22,
                feels_like: 23,
                humidity: 65,
                pressure: 1013
            },
            weather: [{
                description: 'Parcialmente nublado',
                icon: 'cloud-sun'
            }],
            wind: {
                speed: 12,
                deg: 180
            },
            visibility: 10000,
            clouds: { all: 40 }
        };
    }

    updateWeatherWidget(data) {
        if (!data || !data.main) return;

        const widget = document.getElementById('weather-widget');
        
        // Icono del clima
        const weatherIcon = this.getWeatherIcon(data.weather[0].icon || data.weather[0].description);
        widget.querySelector('.weather-main-icon').className = `fas fa-${weatherIcon} weather-main-icon`;
        
        // Temperatura
        widget.querySelector('.weather-temp').textContent = `${data.main.temp}°C`;
        
        // Condición
        const condition = data.weather[0].description;
        widget.querySelector('.weather-condition').textContent = 
            condition.charAt(0).toUpperCase() + condition.slice(1);
        
        // Ubicación
        widget.querySelector('.weather-location span').textContent = data.name;
        
        // Detalles
        document.getElementById('humidity-value').textContent = `${data.main.humidity}%`;
        document.getElementById('wind-value').textContent = `${data.wind.speed} km/h`;
        document.getElementById('visibility-value').textContent = `${(data.visibility / 1000).toFixed(1)} km`;
        document.getElementById('pressure-value').textContent = `${data.main.pressure} hPa`;
        
        // Mostrar widget automáticamente
        this.showWidget();
        
        // Color del widget según temperatura
        this.updateWidgetColor(data.main.temp);
    }

    getWeatherIcon(description) {
        const iconMap = {
            // Iconos OpenWeatherMap
            '01d': 'sun', '01n': 'moon',
            '02d': 'cloud-sun', '02n': 'cloud-moon',
            '03d': 'cloud', '03n': 'cloud',
            '04d': 'cloud', '04n': 'cloud',
            '09d': 'cloud-showers-heavy', '09n': 'cloud-showers-heavy',
            '10d': 'cloud-rain', '10n': 'cloud-rain',
            '11d': 'bolt', '11n': 'bolt',
            '13d': 'snowflake', '13n': 'snowflake',
            '50d': 'smog', '50n': 'smog',
            // Descripciones textuales
            'sun': 'sun', 'cloud-sun': 'cloud-sun', 'cloud': 'cloud',
            'cloud-rain': 'cloud-rain', 'cloud-showers-heavy': 'cloud-showers-heavy',
            'bolt': 'bolt', 'snowflake': 'snowflake', 'smog': 'smog'
        };
        
        return iconMap[description] || 'cloud-sun';
    }

    updateWidgetColor(temp) {
        const widget = document.getElementById('weather-widget');
        let gradient;
        
        if (temp < 10) {
            gradient = 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)'; // Frío
        } else if (temp < 20) {
            gradient = 'linear-gradient(135deg, #00d9ff 0%, #00ffb3 100%)'; // Templado
        } else if (temp < 30) {
            gradient = 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)'; // Cálido
        } else {
            gradient = 'linear-gradient(135deg, #fa709a 0%, #fee140 100%)'; // Caliente
        }
        
        widget.querySelector('.weather-widget-content').style.background = gradient;
    }

    showWeatherOnMap(lat, lng, data) {
        if (!window.geoMap || !window.geoMap.map) return;

        // Crear marcador de clima en el mapa
        const weatherIcon = L.divIcon({
            className: 'weather-map-marker',
            html: `
                <div class="weather-marker-content">
                    <div class="weather-marker-temp">${data.main.temp}°C</div>
                    <i class="fas fa-${this.getWeatherIcon(data.weather[0].icon || data.weather[0].description)}"></i>
                </div>
            `,
            iconSize: [80, 80],
            iconAnchor: [40, 40]
        });

        // Remover marcador de clima anterior si existe
        if (this.weatherMapMarker) {
            geoMap.map.removeLayer(this.weatherMapMarker);
        }

        this.weatherMapMarker = L.marker([lat, lng], { icon: weatherIcon })
            .addTo(geoMap.map)
            .bindPopup(`
                <div style="color: #051018; min-width: 200px;">
                    <h3 style="margin: 0 0 0.5rem 0; color: #2196f3;">
                        <i class="fas fa-cloud-sun"></i> Clima Actual
                    </h3>
                    <div style="margin-bottom: 0.5rem;">
                        <strong>${data.main.temp}°C</strong> - ${data.weather[0].description}
                    </div>
                    <div style="font-size: 0.9rem; color: #666;">
                        <div>💧 Humedad: ${data.main.humidity}%</div>
                        <div>💨 Viento: ${data.wind.speed} km/h</div>
                        <div>👁️ Visibilidad: ${(data.visibility / 1000).toFixed(1)} km</div>
                    </div>
                </div>
            `);
    }

    async refreshWeather() {
        const button = document.querySelector('.refresh-weather');
        const icon = button.querySelector('i');
        
        icon.style.animation = 'spin 1s linear infinite';
        button.disabled = true;

        // Obtener ubicación actual
        if (navigator.geolocation) {
            navigator.geolocation.getCurrentPosition(
                async (position) => {
                    const lat = position.coords.latitude;
                    const lng = position.coords.longitude;
                    
                    // Obtener nombre de ubicación
                    const locationName = await this.getLocationName(lat, lng);
                    
                    await this.getWeatherByCoords(lat, lng, locationName);
                    
                    icon.style.animation = '';
                    button.disabled = false;
                    
                    this.showNotification('Clima actualizado', 'success');
                },
                () => {
                    icon.style.animation = '';
                    button.disabled = false;
                    this.showNotification('No se pudo obtener ubicación', 'error');
                }
            );
        }
    }

    async getLocationName(lat, lng) {
        try {
            const response = await fetch(
                `https://nominatim.openstreetmap.org/reverse?format=json&lat=${lat}&lon=${lng}`
            );
            const data = await response.json();
            
            // Extraer ciudad o nombre relevante
            const address = data.address;
            return address.city || address.town || address.village || address.county || 'Tu Ubicación';
        } catch (error) {
            return 'Tu Ubicación';
        }
    }

    showWeatherError() {
        const widget = document.getElementById('weather-widget');
        widget.querySelector('.weather-temp').textContent = 'N/A';
        widget.querySelector('.weather-condition').textContent = 'No disponible';
        this.showNotification('Error al obtener datos del clima', 'error');
    }

    showNotification(message, type = 'info') {
        if (window.geoMap && typeof geoMap.showNotification === 'function') {
            geoMap.showNotification(message, type);
        }
    }
}

// Estilos del widget de clima
const weatherStyles = document.createElement('style');
weatherStyles.textContent = `
    #weather-widget {
        position: fixed;
        bottom: 30px;
        left: 30px;
        width: 280px;
        background: var(--card-bg);
        backdrop-filter: blur(20px);
        border-radius: 20px;
        border: 2px solid var(--primary-color);
        box-shadow: 0 20px 60px rgba(0, 0, 0, 0.3);
        z-index: 9997;
        opacity: 0;
        visibility: hidden;
        transform: translateY(20px);
        transition: all 0.5s ease;
        overflow: hidden;
        max-height: 600px;
    }

    #weather-widget.active {
        opacity: 1;
        visibility: visible;
        transform: translateY(0);
    }

    #weather-widget.minimized {
        max-height: 120px;
    }

    #weather-widget.minimized .weather-details,
    #weather-widget.minimized .weather-footer {
        display: none;
    }

    .weather-widget-content {
        background: var(--gradient-2);
        padding: 1rem;
        display: flex;
        align-items: center;
        gap: 0.8rem;
        position: relative;
    }

    .weather-controls {
        position: absolute;
        top: 0.5rem;
        right: 0.5rem;
        display: flex;
        gap: 0.3rem;
    }

    .minimize-weather,
    .close-weather {
        background: rgba(0, 0, 0, 0.2);
        border: none;
        width: 28px;
        height: 28px;
        border-radius: 50%;
        color: #fff;
        cursor: pointer;
        display: flex;
        align-items: center;
        justify-content: center;
        transition: all 0.3s ease;
        backdrop-filter: blur(10px);
        font-size: 0.9rem;
    }

    .minimize-weather:hover {
        background: rgba(255, 255, 255, 0.3);
        transform: scale(1.1);
    }

    .close-weather:hover {
        background: rgba(255, 0, 0, 0.7);
        transform: scale(1.1);
    }

    .weather-icon-container {
        background: rgba(255, 255, 255, 0.2);
        width: 60px;
        height: 60px;
        border-radius: 15px;
        display: flex;
        align-items: center;
        justify-content: center;
        backdrop-filter: blur(10px);
        flex-shrink: 0;
    }

    .weather-main-icon {
        font-size: 2rem;
        color: #fff;
        animation: float 3s ease-in-out infinite;
    }

    .weather-info {
        flex: 1;
        color: var(--darker-bg);
    }

    .weather-temp {
        font-size: 2rem;
        font-weight: 800;
        line-height: 1;
        margin-bottom: 0.2rem;
    }

    .weather-condition {
        font-size: 0.85rem;
        font-weight: 600;
        margin-bottom: 0.3rem;
        text-transform: capitalize;
    }

    .weather-location {
        font-size: 0.8rem;
        display: flex;
        align-items: center;
        gap: 0.3rem;
        opacity: 0.9;
    }

    .weather-details {
        padding: 1rem 1.5rem;
        display: grid;
        grid-template-columns: 1fr 1fr;
        gap: 1rem;
        background: var(--darker-bg);
    }

    .weather-detail-item {
        display: flex;
        flex-direction: column;
        gap: 0.3rem;
    }

    .weather-detail-item i {
        color: var(--primary-color);
        font-size: 1.2rem;
    }

    .detail-label {
        font-size: 0.8rem;
        color: var(--text-dark);
        text-transform: uppercase;
        letter-spacing: 0.5px;
    }

    .detail-value {
        font-size: 1rem;
        font-weight: 700;
        color: var(--text-light);
    }

    .weather-footer {
        padding: 1rem 1.5rem;
        background: var(--card-bg);
        border-top: 1px solid rgba(0, 217, 255, 0.1);
    }

    .refresh-weather {
        width: 100%;
        padding: 0.8rem;
        background: transparent;
        border: 2px solid var(--primary-color);
        color: var(--primary-color);
        border-radius: 10px;
        font-weight: 600;
        cursor: pointer;
        transition: all 0.3s ease;
    }

    .refresh-weather:hover:not(:disabled) {
        background: var(--primary-color);
        color: var(--darker-bg);
        transform: translateY(-2px);
    }

    .refresh-weather:disabled {
        opacity: 0.5;
        cursor: not-allowed;
    }

    /* Marcador de clima en el mapa */
    .weather-map-marker {
        background: transparent;
        border: none;
    }

    .weather-marker-content {
        background: linear-gradient(135deg, rgba(0, 217, 255, 0.95), rgba(0, 255, 179, 0.95));
        padding: 0.8rem 1rem;
        border-radius: 15px;
        box-shadow: 0 5px 20px rgba(0, 0, 0, 0.3);
        display: flex;
        flex-direction: column;
        align-items: center;
        gap: 0.3rem;
        color: var(--darker-bg);
        animation: pulse 2s ease-in-out infinite;
    }

    .weather-marker-temp {
        font-size: 1.2rem;
        font-weight: 800;
    }

    .weather-marker-content i {
        font-size: 1.5rem;
    }

    /* Responsive */
    @media (max-width: 768px) {
        #weather-widget {
            bottom: 20px;
            left: 20px;
            right: 20px;
            width: auto;
            max-width: 100%;
        }

        .weather-widget-content {
            padding: 0.8rem;
        }

        .weather-details {
            padding: 0.8rem 1rem;
            gap: 0.8rem;
        }

        .weather-icon-container {
            width: 50px;
            height: 50px;
        }

        .weather-main-icon {
            font-size: 1.5rem;
        }

        .weather-temp {
            font-size: 1.5rem;
        }
    }
`;
document.head.appendChild(weatherStyles);

// Inicializar el gestor de clima cuando el DOM esté listo
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => {
        window.weatherManager = new WeatherManager();
    });
} else {
    window.weatherManager = new WeatherManager();
}