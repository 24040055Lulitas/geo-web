// Clase para manejar el mapa y la geolocalización
class GeoMap {
    constructor() {
        this.map = null;
        this.currentMarker = null;
        this.customMarkers = [];
        this.defaultLocation = [25.4260, -100.9737]; // Saltillo, Coahuila
        this.defaultZoom = 13;
        this.currentLayer = null;
        this.mapLayers = {
            streets: {
                name: '🗺️ Calles',
                url: 'https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png',
                attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
            },
            dark: {
                name: '🌙 Oscuro',
                url: 'https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png',
                attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors &copy; <a href="https://carto.com/attributions">CARTO</a>'
            },
            satellite: {
                name: '🛰️ Satélite',
                url: 'https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}',
                attribution: 'Tiles &copy; Esri &mdash; Source: Esri, i-cubed, USDA, USGS, AEX, GeoEye, Getmapping, Aerogrid, IGN, IGP, UPR-EGP, and the GIS User Community'
            },
            terrain: {
                name: '⛰️ Terreno',
                url: 'https://{s}.tile.opentopomap.org/{z}/{x}/{y}.png',
                attribution: 'Map data: &copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors, <a href="http://viewfinderpanoramas.org">SRTM</a> | Map style: &copy; <a href="https://opentopomap.org">OpenTopoMap</a>'
            },
            voyager: {
                name: '🗺️ Voyager',
                url: 'https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png',
                attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors &copy; <a href="https://carto.com/attributions">CARTO</a>'
            },
            watercolor: {
                name: '🎨 Acuarela',
                url: 'https://tiles.stadiamaps.com/tiles/stamen_watercolor/{z}/{x}/{y}.jpg',
                attribution: '&copy; <a href="https://stadiamaps.com/" target="_blank">Stadia Maps</a> &copy; <a href="https://www.stamen.com/" target="_blank">Stamen Design</a> &copy; <a href="https://openmaptiles.org/" target="_blank">OpenMapTiles</a> &copy; <a href="https://www.openstreetmap.org/about" target="_blank">OpenStreetMap</a> contributors'
            }
        };
        this.currentLayerKey = 'dark';
    }

    // Inicializar el mapa
    initMap() {
        // Crear el mapa centrado en Saltillo
        this.map = L.map('map', {
            attributionControl: false // Ocultar atribuciones para evitar cuadros blancos
        }).setView(this.defaultLocation, this.defaultZoom);

        // Agregar capa inicial
        this.changeMapLayer(this.currentLayerKey);

        // Crear selector de capas
        this.createLayerSelector();

        // Evento de clic en el mapa para agregar marcador
        this.map.on('click', (e) => {
            this.addMarkerAtPosition(e.latlng.lat, e.latlng.lng, 'Ubicación personalizada');
        });

        // Agregar controles de escala
        L.control.scale({
            imperial: false,
            metric: true
        }).addTo(this.map);

        console.log('✅ Mapa inicializado correctamente');
    }

    // Crear selector de capas de mapa
    createLayerSelector() {
        const selector = document.createElement('div');
        selector.className = 'map-layer-selector';
        selector.innerHTML = `
            <button class="layer-selector-btn" onclick="geoMap.toggleLayerPanel()">
                <i class="fas fa-layer-group"></i>
                <span>Capas</span>
            </button>
            <div class="layer-panel" id="layer-panel">
                <div class="layer-panel-header">
                    <h4><i class="fas fa-map"></i> Tipo de Mapa</h4>
                </div>
                <div class="layer-options">
                    ${Object.keys(this.mapLayers).map(key => `
                        <button class="layer-option ${key === this.currentLayerKey ? 'active' : ''}" 
                                data-layer="${key}"
                                onclick="geoMap.selectLayer('${key}')">
                            ${this.mapLayers[key].name}
                        </button>
                    `).join('')}
                </div>
            </div>
        `;
        document.body.appendChild(selector);
    }

    // Cambiar capa del mapa
    changeMapLayer(layerKey) {
        if (!this.mapLayers[layerKey]) return;

        // Remover capa actual si existe
        if (this.currentLayer) {
            this.map.removeLayer(this.currentLayer);
        }

        // Agregar nueva capa
        const layer = this.mapLayers[layerKey];
        this.currentLayer = L.tileLayer(layer.url, {
            attribution: layer.attribution,
            subdomains: 'abcd',
            maxZoom: 19
        }).addTo(this.map);

        this.currentLayerKey = layerKey;

        // Guardar preferencia
        localStorage.setItem('preferred_map_layer', layerKey);
    }

    // Seleccionar capa desde el panel
    selectLayer(layerKey) {
        this.changeMapLayer(layerKey);

        // Actualizar UI
        document.querySelectorAll('.layer-option').forEach(btn => {
            btn.classList.remove('active');
        });
        document.querySelector(`[data-layer="${layerKey}"]`).classList.add('active');

        // Cerrar panel
        this.toggleLayerPanel();

        this.showSuccess(`Mapa cambiado a: ${this.mapLayers[layerKey].name}`);
    }

    // Toggle del panel de capas
    toggleLayerPanel() {
        const panel = document.getElementById('layer-panel');
        panel.classList.toggle('active');
    }

    // Obtener ubicación actual del usuario con GPS
    getCurrentLocation() {
        // Mostrar estado de carga
        this.showLoading('Obteniendo tu ubicación GPS...');

        if (!navigator.geolocation) {
            this.showError('Tu navegador no soporta geolocalización');
            return;
        }

        navigator.geolocation.getCurrentPosition(
            async (position) => {
                const lat = position.coords.latitude;
                const lng = position.coords.longitude;
                const accuracy = position.coords.accuracy;

                // Actualizar información en pantalla
                this.updateLocationInfo(lat, lng, accuracy);

                // Centrar mapa en la ubicación
                this.map.setView([lat, lng], 16);

                // Agregar marcador
                this.addCurrentLocationMarker(lat, lng, accuracy);

                // Obtener dirección mediante geocodificación reversa
                const address = await this.reverseGeocode(lat, lng);

                // Obtener clima de la ubicación actual
                if (window.weatherManager) {
                    const locationName = this.extractCityName(address);
                    weatherManager.getWeatherByCoords(lat, lng, locationName);
                }

                this.hideLoading();
                this.showSuccess('¡Ubicación obtenida con éxito!');
            },
            (error) => {
                this.hideLoading();
                this.handleGeolocationError(error);
            },
            {
                enableHighAccuracy: true,
                timeout: 10000,
                maximumAge: 0
            }
        );
    }

    // Agregar marcador de ubicación actual con círculo de precisión
    addCurrentLocationMarker(lat, lng, accuracy) {
        // Eliminar marcador anterior si existe
        if (this.currentMarker) {
            this.map.removeLayer(this.currentMarker);
        }

        // Crear ícono personalizado
        const customIcon = L.divIcon({
            className: 'custom-marker',
            html: `
                <div style="
                    background: linear-gradient(135deg, #00d9ff 0%, #00ffb3 100%);
                    width: 30px;
                    height: 30px;
                    border-radius: 50%;
                    border: 4px solid #fff;
                    box-shadow: 0 4px 15px rgba(0,217,255,0.5);
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    animation: pulse 2s infinite;
                ">
                    <i class="fas fa-user" style="color: #051018; font-size: 14px;"></i>
                </div>
            `,
            iconSize: [30, 30],
            iconAnchor: [15, 15]
        });

        // Agregar marcador
        this.currentMarker = L.marker([lat, lng], { icon: customIcon })
            .addTo(this.map)
            .bindPopup(`
                <div style="color: #051018; font-weight: 600;">
                    <strong>📍 Tu ubicación actual</strong><br>
                    <small>Lat: ${lat.toFixed(6)}, Lng: ${lng.toFixed(6)}</small><br>
                    <small>Precisión: ±${accuracy.toFixed(0)} metros</small>
                </div>
            `)
            .openPopup();

        // Agregar círculo de precisión
        L.circle([lat, lng], {
            color: '#00d9ff',
            fillColor: '#00d9ff',
            fillOpacity: 0.1,
            radius: accuracy
        }).addTo(this.map);
    }

    // Buscar ubicación por nombre
    async searchLocation() {
        const searchInput = document.getElementById('search-input');
        const query = searchInput.value.trim();

        if (!query) {
            this.showError('Por favor ingresa un lugar para buscar');
            return;
        }

        this.showLoading('Buscando ubicación...');

        try {
            // Usar Nominatim API para geocodificación
            const response = await fetch(
                `https://nominatim.openstreetmap.org/search?format=json&q=${encodeURIComponent(query)}&limit=1`
            );
            const data = await response.json();

            if (data && data.length > 0) {
                const result = data[0];
                const lat = parseFloat(result.lat);
                const lng = parseFloat(result.lon);

                // Actualizar información
                this.updateLocationInfo(lat, lng, null);
                document.getElementById('address-value').textContent = result.display_name;

                // Centrar mapa
                this.map.setView([lat, lng], 14);

                // Agregar marcador
                this.addMarkerAtPosition(lat, lng, result.display_name);

                // Obtener clima
                if (window.weatherManager) {
                    const locationName = this.extractCityName(result.display_name);
                    weatherManager.getWeatherByCoords(lat, lng, locationName);
                }

                this.hideLoading();
                this.showSuccess(`Ubicación encontrada: ${result.display_name}`);
            } else {
                this.hideLoading();
                this.showError('No se encontró la ubicación. Intenta con otro nombre.');
            }
        } catch (error) {
            this.hideLoading();
            this.showError('Error al buscar la ubicación: ' + error.message);
            console.error('Error en búsqueda:', error);
        }
    }

    // Geocodificación reversa (convertir coordenadas a dirección)
    async reverseGeocode(lat, lng) {
        try {
            const response = await fetch(
                `https://nominatim.openstreetmap.org/reverse?format=json&lat=${lat}&lon=${lng}`
            );
            const data = await response.json();

            if (data && data.display_name) {
                document.getElementById('address-value').textContent = data.display_name;
                return data.display_name;
            }
            return null;
        } catch (error) {
            console.error('Error en geocodificación reversa:', error);
            document.getElementById('address-value').textContent = 'No disponible';
            return null;
        }
    }

    // Extraer nombre de ciudad de la dirección
    extractCityName(address) {
        if (!address) return 'Tu Ubicación';
        
        // Intentar extraer ciudad de la dirección
        const parts = address.split(',');
        if (parts.length >= 2) {
            // Generalmente la ciudad está en las primeras 2-3 partes
            return parts[0].trim() || parts[1].trim() || 'Tu Ubicación';
        }
        return 'Tu Ubicación';
    }

    // Agregar marcador en una posición específica
    addMarkerAtPosition(lat, lng, title = 'Marcador personalizado') {
        const marker = L.marker([lat, lng])
            .addTo(this.map)
            .bindPopup(`
                <div style="color: #051018;">
                    <strong>${title}</strong><br>
                    <small>Lat: ${lat.toFixed(6)}</small><br>
                    <small>Lng: ${lng.toFixed(6)}</small>
                </div>
            `)
            .openPopup();

        this.customMarkers.push(marker);
    }

    // Agregar marcador personalizado
    addCustomMarker() {
        const center = this.map.getCenter();
        this.addMarkerAtPosition(center.lat, center.lng, 'Marcador personalizado');
        this.showSuccess('Marcador agregado. Haz clic en el mapa para agregar más.');
    }

    // Actualizar información de ubicación en pantalla
    updateLocationInfo(lat, lng, accuracy) {
        document.getElementById('lat-value').textContent = lat.toFixed(6);
        document.getElementById('lng-value').textContent = lng.toFixed(6);
        
        if (accuracy) {
            document.getElementById('accuracy-value').textContent = `±${accuracy.toFixed(0)} metros`;
        } else {
            document.getElementById('accuracy-value').textContent = 'Búsqueda';
        }
    }

    // Reiniciar mapa
    resetMap() {
        // Eliminar marcadores
        if (this.currentMarker) {
            this.map.removeLayer(this.currentMarker);
            this.currentMarker = null;
        }

        this.customMarkers.forEach(marker => {
            this.map.removeLayer(marker);
        });
        this.customMarkers = [];

        // Limpiar todas las capas excepto la base
        this.map.eachLayer((layer) => {
            if (layer instanceof L.Circle || layer instanceof L.Marker) {
                this.map.removeLayer(layer);
            }
        });

        // Volver a vista por defecto
        this.map.setView(this.defaultLocation, this.defaultZoom);

        // Limpiar información
        document.getElementById('lat-value').textContent = '---';
        document.getElementById('lng-value').textContent = '---';
        document.getElementById('accuracy-value').textContent = '---';
        document.getElementById('address-value').textContent = '---';
        document.getElementById('search-input').value = '';

        this.showSuccess('Mapa reiniciado');
    }

    // Manejo de errores de geolocalización
    handleGeolocationError(error) {
        let errorMessage = '';
        switch (error.code) {
            case error.PERMISSION_DENIED:
                errorMessage = 'Permiso de ubicación denegado. Por favor habilita los permisos de ubicación en tu navegador.';
                break;
            case error.POSITION_UNAVAILABLE:
                errorMessage = 'Información de ubicación no disponible. Intenta de nuevo.';
                break;
            case error.TIMEOUT:
                errorMessage = 'La solicitud de ubicación ha expirado. Intenta de nuevo.';
                break;
            default:
                errorMessage = 'Error desconocido al obtener ubicación.';
        }
        this.showError(errorMessage);
    }

    // Mostrar mensaje de carga
    showLoading(message) {
        // Crear overlay si no existe
        let overlay = document.getElementById('loading-overlay');
        if (!overlay) {
            overlay = document.createElement('div');
            overlay.id = 'loading-overlay';
            overlay.style.cssText = `
                position: fixed;
                top: 0;
                left: 0;
                width: 100%;
                height: 100%;
                background: rgba(10, 25, 41, 0.95);
                display: flex;
                flex-direction: column;
                justify-content: center;
                align-items: center;
                z-index: 10000;
                backdrop-filter: blur(5px);
            `;
            document.body.appendChild(overlay);
        }
        overlay.innerHTML = `
            <div class="loading"></div>
            <p style="color: var(--primary-color); margin-top: 1rem; font-size: 1.1rem;">${message}</p>
        `;
        overlay.style.display = 'flex';
    }

    // Ocultar mensaje de carga
    hideLoading() {
        const overlay = document.getElementById('loading-overlay');
        if (overlay) {
            overlay.style.display = 'none';
        }
    }

    // Mostrar mensaje de éxito
    showSuccess(message) {
        this.showNotification(message, 'success');
    }

    // Mostrar mensaje de error
    showError(message) {
        this.showNotification(message, 'error');
    }

    // Sistema de notificaciones
    showNotification(message, type = 'info') {
        const notification = document.createElement('div');
        notification.style.cssText = `
            position: fixed;
            top: 100px;
            right: 20px;
            padding: 1rem 1.5rem;
            background: ${type === 'error' ? 'rgba(255, 107, 107, 0.95)' : 'rgba(0, 217, 255, 0.95)'};
            color: ${type === 'error' ? '#fff' : '#051018'};
            border-radius: 10px;
            font-weight: 600;
            z-index: 9999;
            box-shadow: 0 10px 30px rgba(0, 0, 0, 0.3);
            animation: slideIn 0.3s ease;
            max-width: 400px;
        `;
        notification.innerHTML = `
            <i class="fas fa-${type === 'error' ? 'exclamation-circle' : 'check-circle'}"></i>
            ${message}
        `;
        document.body.appendChild(notification);

        setTimeout(() => {
            notification.style.animation = 'slideOut 0.3s ease';
            setTimeout(() => notification.remove(), 300);
        }, 4000);
    }
}

// Agregar estilos de animación
const style = document.createElement('style');
style.textContent = `
    @keyframes slideIn {
        from {
            transform: translateX(400px);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
    
    @keyframes slideOut {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(400px);
            opacity: 0;
        }
    }

    @keyframes pulse {
        0%, 100% {
            box-shadow: 0 4px 15px rgba(0,217,255,0.5);
        }
        50% {
            box-shadow: 0 4px 30px rgba(0,217,255,0.8);
        }
    }

    .leaflet-popup-content-wrapper {
        background: rgba(255, 255, 255, 0.98);
        border-radius: 10px;
    }

    .leaflet-popup-tip {
        background: rgba(255, 255, 255, 0.98);
    }
`;
document.head.appendChild(style);

// Estilos para el selector de capas
const layerStyles = document.createElement('style');
layerStyles.textContent = `
    .map-layer-selector {
        position: absolute;
        top: 90px;
        left: 10px;
        z-index: 1000;
    }

    .layer-selector-btn {
        background: var(--card-bg);
        backdrop-filter: blur(10px);
        border: 2px solid var(--primary-color);
        padding: 0.8rem 1.2rem;
        border-radius: 10px;
        color: var(--text-light);
        font-weight: 600;
        cursor: pointer;
        display: flex;
        align-items: center;
        gap: 0.5rem;
        transition: all 0.3s ease;
        box-shadow: 0 5px 15px rgba(0, 0, 0, 0.3);
    }

    .layer-selector-btn:hover {
        background: var(--primary-color);
        color: var(--darker-bg);
        transform: translateY(-2px);
        box-shadow: 0 7px 20px rgba(0, 217, 255, 0.4);
    }

    .layer-selector-btn i {
        font-size: 1.1rem;
    }

    .layer-panel {
        position: absolute;
        top: 60px;
        left: 0;
        background: var(--card-bg);
        backdrop-filter: blur(20px);
        border: 2px solid var(--primary-color);
        border-radius: 15px;
        padding: 1rem;
        min-width: 200px;
        box-shadow: 0 10px 30px rgba(0, 0, 0, 0.5);
        opacity: 0;
        visibility: hidden;
        transform: translateY(-10px);
        transition: all 0.3s ease;
    }

    .layer-panel.active {
        opacity: 1;
        visibility: visible;
        transform: translateY(0);
    }

    .layer-panel-header {
        margin-bottom: 0.8rem;
        padding-bottom: 0.5rem;
        border-bottom: 1px solid rgba(0, 217, 255, 0.2);
    }

    .layer-panel-header h4 {
        margin: 0;
        color: var(--primary-color);
        font-size: 1rem;
        display: flex;
        align-items: center;
        gap: 0.5rem;
    }

    .layer-options {
        display: flex;
        flex-direction: column;
        gap: 0.5rem;
    }

    .layer-option {
        background: rgba(0, 217, 255, 0.05);
        border: 1px solid rgba(0, 217, 255, 0.2);
        padding: 0.7rem 1rem;
        border-radius: 8px;
        color: var(--text-light);
        cursor: pointer;
        transition: all 0.3s ease;
        text-align: left;
        font-weight: 500;
        font-size: 0.95rem;
    }

    .layer-option:hover {
        background: rgba(0, 217, 255, 0.1);
        border-color: var(--primary-color);
        transform: translateX(5px);
    }

    .layer-option.active {
        background: var(--gradient-2);
        border-color: var(--secondary-color);
        color: var(--darker-bg);
        font-weight: 700;
        box-shadow: 0 3px 10px rgba(0, 217, 255, 0.3);
    }

    .layer-option.active::after {
        content: ' ✓';
        font-weight: 700;
    }

    /* Responsive */
    @media (max-width: 768px) {
        .map-layer-selector {
            top: 80px;
            left: 10px;
        }

        .layer-selector-btn span {
            display: none;
        }

        .layer-selector-btn {
            padding: 0.7rem;
            width: 45px;
            height: 45px;
            justify-content: center;
        }

        .layer-panel {
            min-width: 180px;
        }
    }
`;
document.head.appendChild(layerStyles);

// Crear instancia global
const geoMap = new GeoMap();