// Contenido de todas las secciones
const content = {
    home: {
        render: () => `
            <div class="hero-section">
                <div class="hero-icon">
                    <i class="fas fa-globe"></i>
                </div>
                <h1>Geolocalización</h1>
                <h2>Explora el Mundo de la Tecnología de Ubicación</h2>
                <p>Descubre cómo funciona la geolocalización, aprende sobre APIs y observa tu posición en tiempo real en un mapa interactivo</p>
                <div class="hero-buttons">
                    <a href="#que-es" class="btn btn-primary">
                        <i class="fas fa-compass"></i>
                        Comenzar a Aprender
                    </a>
                    <a href="#demo" class="btn btn-secondary">
                        <i class="fas fa-map-marked-alt"></i>
                        Ver Mapa en Vivo
                    </a>
                </div>
            </div>
        `
    },

    queEs: {
        render: () => `
            <div class="content-section">
                <div class="section-header">
                    <h1>¿Qué es la Geolocalización?</h1>
                    <p>Descubre la tecnología que hace posible ubicar dispositivos en cualquier parte del mundo</p>
                </div>

                <div class="info-list">
                    <div class="info-item">
                        <h3><i class="fas fa-map-pin"></i> Definición</h3>
                        <p>La <strong>geolocalización</strong> es el proceso de identificar o estimar la ubicación geográfica real de un objeto, como un teléfono móvil, computadora, o cualquier dispositivo conectado a Internet. Esta tecnología utiliza coordenadas geográficas (latitud y longitud) para determinar la posición exacta de un dispositivo en la Tierra.</p>
                    </div>

                    <div class="info-item">
                        <h3><i class="fas fa-satellite"></i> ¿Cómo Funciona?</h3>
                        <p>La geolocalización funciona mediante diferentes tecnologías:</p>
                        <ul style="margin-top: 1rem; padding-left: 2rem; color: var(--text-dark);">
                            <li><strong>GPS (Global Positioning System):</strong> Utiliza satélites para triangular la posición exacta con precisión de metros</li>
                            <li><strong>Redes WiFi:</strong> Identifica la ubicación mediante puntos de acceso WiFi cercanos</li>
                            <li><strong>Torres celulares:</strong> Determina la ubicación basándose en la señal de torres de telefonía móvil</li>
                            <li><strong>Dirección IP:</strong> Aproxima la ubicación mediante la dirección IP del dispositivo</li>
                        </ul>
                    </div>

                    <div class="info-item">
                        <h3><i class="fas fa-chart-line"></i> Precisión</h3>
                        <p>La precisión de la geolocalización varía según el método utilizado:</p>
                        <ul style="margin-top: 1rem; padding-left: 2rem; color: var(--text-dark);">
                            <li><strong>GPS:</strong> 4-10 metros en condiciones óptimas</li>
                            <li><strong>WiFi:</strong> 10-50 metros en áreas urbanas</li>
                            <li><strong>Redes celulares:</strong> 100-1000 metros</li>
                            <li><strong>IP Address:</strong> Ciudad o región (varios kilómetros)</li>
                        </ul>
                    </div>

                    <div class="info-item">
                        <h3><i class="fas fa-lock"></i> Privacidad y Permisos</h3>
                        <p>Los navegadores web y sistemas operativos modernos requieren el <strong>consentimiento explícito del usuario</strong> antes de acceder a su ubicación. Esto protege la privacidad y asegura que las aplicaciones no accedan a datos de ubicación sin autorización.</p>
                    </div>
                </div>

                <div class="cards-grid" style="margin-top: 3rem;">
                    <div class="card">
                        <div class="card-icon"><i class="fas fa-mobile-alt"></i></div>
                        <h3>Dispositivos Móviles</h3>
                        <p>Los smartphones combinan GPS, WiFi y datos celulares para proporcionar la ubicación más precisa posible en tiempo real.</p>
                    </div>
                    <div class="card">
                        <div class="card-icon"><i class="fas fa-laptop"></i></div>
                        <h3>Navegadores Web</h3>
                        <p>Los navegadores modernos incluyen la API de Geolocalización que permite a las aplicaciones web acceder a la ubicación del usuario.</p>
                    </div>
                    <div class="card">
                        <div class="card-icon"><i class="fas fa-car"></i></div>
                        <h3>Sistemas de Navegación</h3>
                        <p>GPS en vehículos y dispositivos dedicados proporcionan navegación turn-by-turn con precisión submétrica.</p>
                    </div>
                </div>
            </div>
        `
    },

    tipos: {
        render: () => `
            <div class="content-section">
                <div class="section-header">
                    <h1>Tipos de Geolocalización</h1>
                    <p>Conoce los diferentes métodos y tecnologías utilizados para determinar ubicaciones</p>
                </div>

                <div class="cards-grid">
                    <div class="card">
                        <div class="card-icon"><i class="fas fa-satellite-dish"></i></div>
                        <h3>1. GPS (Global Positioning System)</h3>
                        <p><strong>Descripción:</strong> Sistema de navegación por satélite que proporciona información de ubicación y tiempo en todas las condiciones climáticas.</p>
                        <p style="margin-top: 1rem;"><strong>Ventajas:</strong> Alta precisión (4-10m), funciona en exteriores, disponible globalmente.</p>
                        <p><strong>Desventajas:</strong> No funciona bien en interiores, consume batería, requiere línea de vista al cielo.</p>
                        <p><strong>Uso común:</strong> Navegación vehicular, tracking de entregas, deportes outdoor.</p>
                    </div>

                    <div class="card">
                        <div class="card-icon"><i class="fas fa-wifi"></i></div>
                        <h3>2. Geolocalización WiFi</h3>
                        <p><strong>Descripción:</strong> Utiliza la dirección MAC y la intensidad de señal de puntos de acceso WiFi cercanos para determinar la ubicación.</p>
                        <p style="margin-top: 1rem;"><strong>Ventajas:</strong> Funciona en interiores, menor consumo de batería que GPS, buena precisión en áreas urbanas.</p>
                        <p><strong>Desventajas:</strong> Requiere base de datos de puntos WiFi, menos preciso en áreas rurales.</p>
                        <p><strong>Uso común:</strong> Navegación en centros comerciales, localización en edificios, aplicaciones móviles.</p>
                    </div>

                    <div class="card">
                        <div class="card-icon"><i class="fas fa-broadcast-tower"></i></div>
                        <h3>3. Geolocalización por Red Celular</h3>
                        <p><strong>Descripción:</strong> Determina la ubicación mediante triangulación de torres de telefonía celular.</p>
                        <p style="margin-top: 1rem;"><strong>Ventajas:</strong> Funciona en cualquier lugar con cobertura celular, bajo consumo de energía.</p>
                        <p><strong>Desventajas:</strong> Menor precisión (100-1000m), varía según densidad de torres.</p>
                        <p><strong>Uso común:</strong> Servicios de emergencia, seguimiento aproximado, backup cuando GPS no está disponible.</p>
                    </div>

                    <div class="card">
                        <div class="card-icon"><i class="fas fa-network-wired"></i></div>
                        <h3>4. Geolocalización por IP</h3>
                        <p><strong>Descripción:</strong> Estima la ubicación geográfica basándose en la dirección IP del dispositivo.</p>
                        <p style="margin-top: 1rem;"><strong>Ventajas:</strong> No requiere permisos del usuario, funciona en cualquier dispositivo conectado.</p>
                        <p><strong>Desventajas:</strong> Muy baja precisión (ciudad/región), puede ser inexacta con VPNs.</p>
                        <p><strong>Uso común:</strong> Contenido localizado, detección de fraude, análisis web.</p>
                    </div>

                    <div class="card">
                        <div class="card-icon"><i class="fas fa-bluetooth-b"></i></div>
                        <h3>5. Bluetooth y Beacons</h3>
                        <p><strong>Descripción:</strong> Utiliza dispositivos Bluetooth de baja energía (BLE) para determinar ubicación precisa en interiores.</p>
                        <p style="margin-top: 1rem;"><strong>Ventajas:</strong> Alta precisión en interiores (1-3m), bajo consumo, ideal para espacios cerrados.</p>
                        <p><strong>Desventajas:</strong> Requiere infraestructura de beacons, alcance limitado.</p>
                        <p><strong>Uso común:</strong> Navegación en aeropuertos, marketing de proximidad, museos interactivos.</p>
                    </div>

                    <div class="card">
                        <div class="card-icon"><i class="fas fa-map-marked"></i></div>
                        <h3>6. Geolocalización Híbrida</h3>
                        <p><strong>Descripción:</strong> Combina múltiples tecnologías (GPS + WiFi + Celular) para obtener la mejor precisión posible.</p>
                        <p style="margin-top: 1rem;"><strong>Ventajas:</strong> Máxima precisión y confiabilidad, funciona en más situaciones.</p>
                        <p><strong>Desventajas:</strong> Mayor consumo de recursos, más complejo de implementar.</p>
                        <p><strong>Uso común:</strong> Smartphones modernos, aplicaciones de mapas, servicios de ride-sharing.</p>
                    </div>
                </div>

                <div class="info-list" style="margin-top: 3rem;">
                    <h2><i class="fas fa-chart-bar"></i> Comparativa de Precisión</h2>
                    <div style="background: var(--darker-bg); padding: 2rem; border-radius: 15px; margin-top: 1rem;">
                        <div style="display: grid; gap: 1rem;">
                            <div style="display: flex; justify-content: space-between; align-items: center; padding: 1rem; background: rgba(0,217,255,0.05); border-radius: 10px;">
                                <span>GPS</span>
                                <div style="flex: 1; height: 10px; background: rgba(0,217,255,0.2); margin: 0 1rem; border-radius: 5px; overflow: hidden;">
                                    <div style="width: 95%; height: 100%; background: var(--gradient-2);"></div>
                                </div>
                                <span style="color: var(--secondary-color);">95%</span>
                            </div>
                            <div style="display: flex; justify-content: space-between; align-items: center; padding: 1rem; background: rgba(0,217,255,0.05); border-radius: 10px;">
                                <span>WiFi</span>
                                <div style="flex: 1; height: 10px; background: rgba(0,217,255,0.2); margin: 0 1rem; border-radius: 5px; overflow: hidden;">
                                    <div style="width: 75%; height: 100%; background: var(--gradient-2);"></div>
                                </div>
                                <span style="color: var(--secondary-color);">75%</span>
                            </div>
                            <div style="display: flex; justify-content: space-between; align-items: center; padding: 1rem; background: rgba(0,217,255,0.05); border-radius: 10px;">
                                <span>Celular</span>
                                <div style="flex: 1; height: 10px; background: rgba(0,217,255,0.2); margin: 0 1rem; border-radius: 5px; overflow: hidden;">
                                    <div style="width: 50%; height: 100%; background: var(--gradient-2);"></div>
                                </div>
                                <span style="color: var(--secondary-color);">50%</span>
                            </div>
                            <div style="display: flex; justify-content: space-between; align-items: center; padding: 1rem; background: rgba(0,217,255,0.05); border-radius: 10px;">
                                <span>IP</span>
                                <div style="flex: 1; height: 10px; background: rgba(0,217,255,0.2); margin: 0 1rem; border-radius: 5px; overflow: hidden;">
                                    <div style="width: 25%; height: 100%; background: var(--gradient-2);"></div>
                                </div>
                                <span style="color: var(--secondary-color);">25%</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        `
    },

    aplicaciones: {
        render: () => `
            <div class="content-section">
                <div class="section-header">
                    <h1>Aplicaciones que Utilizan Geolocalización</h1>
                    <p>Descubre las 5 aplicaciones más populares y cómo aprovechan esta tecnología</p>
                </div>

                <div class="cards-grid">
                    <div class="card">
                        <div class="card-icon"><i class="fab fa-google"></i></div>
                        <h3>1. Google Maps</h3>
                        <p><strong>Uso de Geolocalización:</strong></p>
                        <ul style="margin-top: 1rem; padding-left: 1.5rem; color: var(--text-dark); line-height: 2;">
                            <li>Navegación turn-by-turn en tiempo real</li>
                            <li>Búsqueda de lugares cercanos</li>
                            <li>Estimación de tiempos de llegada</li>
                            <li>Información de tráfico en vivo</li>
                            <li>Street View y exploración 360°</li>
                        </ul>
                        <p style="margin-top: 1rem;"><strong>Tecnología:</strong> GPS + WiFi + Datos celulares (híbrida)</p>
                    </div>

                    <div class="card">
                        <div class="card-icon"><i class="fab fa-uber"></i></div>
                        <h3>2. Uber / Lyft</h3>
                        <p><strong>Uso de Geolocalización:</strong></p>
                        <ul style="margin-top: 1rem; padding-left: 1.5rem; color: var(--text-dark); line-height: 2;">
                            <li>Localización en tiempo real del conductor</li>
                            <li>Cálculo automático de rutas</li>
                            <li>Estimación de tarifas según distancia</li>
                            <li>Tracking del viaje en vivo</li>
                            <li>Historial de viajes con ubicaciones</li>
                        </ul>
                        <p style="margin-top: 1rem;"><strong>Tecnología:</strong> GPS de alta precisión + APIs de mapas</p>
                    </div>

                    <div class="card">
                        <div class="card-icon"><i class="fab fa-instagram"></i></div>
                        <h3>3. Instagram</h3>
                        <p><strong>Uso de Geolocalización:</strong></p>
                        <ul style="margin-top: 1rem; padding-left: 1.5rem; color: var(--text-dark); line-height: 2;">
                            <li>Etiquetado de ubicación en publicaciones</li>
                            <li>Búsqueda de contenido por lugar</li>
                            <li>Stories con ubicaciones</li>
                            <li>Mapas de lugares visitados</li>
                            <li>Descubrimiento de negocios locales</li>
                        </ul>
                        <p style="margin-top: 1rem;"><strong>Tecnología:</strong> GPS + base de datos de lugares verificados</p>
                    </div>

                    <div class="card">
                        <div class="card-icon"><i class="fas fa-utensils"></i></div>
                        <h3>4. Uber Eats / Rappi</h3>
                        <p><strong>Uso de Geolocalización:</strong></p>
                        <ul style="margin-top: 1rem; padding-left: 1.5rem; color: var(--text-dark); line-height: 2;">
                            <li>Búsqueda de restaurantes cercanos</li>
                            <li>Seguimiento del repartidor en tiempo real</li>
                            <li>Cálculo de tiempo de entrega</li>
                            <li>Confirmación de dirección de entrega</li>
                            <li>Geofencing para zonas de cobertura</li>
                        </ul>
                        <p style="margin-top: 1rem;"><strong>Tecnología:</strong> GPS + Geofencing + APIs de routing</p>
                    </div>

                    <div class="card">
                        <div class="card-icon"><i class="fas fa-dumbbell"></i></div>
                        <h3>5. Strava / Nike Run Club</h3>
                        <p><strong>Uso de Geolocalización:</strong></p>
                        <ul style="margin-top: 1rem; padding-left: 1.5rem; color: var(--text-dark); line-height: 2;">
                            <li>Tracking de rutas de ejercicio</li>
                            <li>Medición de distancias recorridas</li>
                            <li>Mapas de calor de actividades</li>
                            <li>Segmentos y rankings por ubicación</li>
                            <li>Estadísticas de elevación y velocidad</li>
                        </ul>
                        <p style="margin-top: 1rem;"><strong>Tecnología:</strong> GPS de alta frecuencia + acelerómetro</p>
                    </div>
                </div>

                <div class="info-list" style="margin-top: 3rem;">
                    <h2><i class="fas fa-industry"></i> Otros Sectores que Usan Geolocalización</h2>
                    <div class="info-item">
                        <h3><i class="fas fa-truck"></i> Logística y Entregas</h3>
                        <p>Amazon, FedEx, DHL usan geolocalización para optimizar rutas, rastrear paquetes y mejorar eficiencia de entregas.</p>
                    </div>
                    <div class="info-item">
                        <h3><i class="fas fa-shield-alt"></i> Seguridad</h3>
                        <p>Aplicaciones de emergencia (911), rastreo de dispositivos robados, y sistemas de seguridad personal.</p>
                    </div>
                    <div class="info-item">
                        <h3><i class="fas fa-shopping-cart"></i> Retail y Marketing</h3>
                        <p>Publicidad basada en ubicación, ofertas de proximidad, análisis de tráfico en tiendas físicas.</p>
                    </div>
                    <div class="info-item">
                        <h3><i class="fas fa-plane"></i> Turismo</h3>
                        <p>Guías turísticas interactivas, información contextual de lugares históricos, recomendaciones locales.</p>
                    </div>
                </div>
            </div>
        `
    },

    api: {
        render: () => `
            <div class="content-section">
                <div class="section-header">
                    <h1>¿Qué es una API?</h1>
                    <p>Comprende el concepto fundamental detrás de las APIs y cómo permiten la geolocalización</p>
                </div>

                <div class="info-list">
                    <div class="info-item">
                        <h3><i class="fas fa-plug"></i> Definición de API</h3>
                        <p><strong>API (Application Programming Interface)</strong> o Interfaz de Programación de Aplicaciones, es un conjunto de definiciones y protocolos que permite que diferentes aplicaciones de software se comuniquen entre sí. Es como un "contrato" que define cómo un programa puede solicitar servicios de otro programa.</p>
                    </div>

                    <div class="info-item">
                        <h3><i class="fas fa-comments"></i> Analogía del Restaurante</h3>
                        <p>Imagina que una API es como un <strong>mesero en un restaurante</strong>:</p>
                        <ul style="margin-top: 1rem; padding-left: 2rem; color: var(--text-dark);">
                            <li><strong>Tú (Cliente):</strong> La aplicación que necesita información</li>
                            <li><strong>El Mesero (API):</strong> El intermediario que lleva tu pedido</li>
                            <li><strong>La Cocina (Servidor):</strong> El sistema que procesa la solicitud</li>
                            <li><strong>La Comida (Datos):</strong> La información que recibes</li>
                        </ul>
                        <p style="margin-top: 1rem;">No necesitas saber cómo se cocina la comida (cómo funciona el servidor), solo necesitas saber cómo pedirla (usar la API).</p>
                    </div>

                    <div class="info-item">
                        <h3><i class="fas fa-code"></i> ¿Cómo Funciona una API?</h3>
                        <p>Las APIs funcionan mediante <strong>solicitudes (requests)</strong> y <strong>respuestas (responses)</strong>:</p>
                        <ol style="margin-top: 1rem; padding-left: 2rem; color: var(--text-dark); line-height: 2;">
                            <li><strong>Solicitud:</strong> Tu aplicación envía una petición a la API</li>
                            <li><strong>Procesamiento:</strong> El servidor procesa la solicitud</li>
                            <li><strong>Respuesta:</strong> La API devuelve los datos solicitados</li>
                            <li><strong>Uso:</strong> Tu aplicación usa los datos recibidos</li>
                        </ol>
                    </div>
                </div>

                <div class="code-block">
                    <h3 style="color: var(--primary-color); margin-bottom: 1rem;"><i class="fas fa-terminal"></i> Ejemplo de API de Geolocalización</h3>
                    <pre>// Solicitud a la API de Geolocalización del Navegador
navigator.geolocation.getCurrentPosition(
    function(position) {
        // Respuesta exitosa con datos de ubicación
        console.log("Latitud: " + position.coords.latitude);
        console.log("Longitud: " + position.coords.longitude);
        console.log("Precisión: " + position.coords.accuracy + " metros");
    },
    function(error) {
        // Manejo de errores
        console.log("Error: " + error.message);
    }
);</pre>
                </div>

                <div class="cards-grid" style="margin-top: 3rem;">
                    <div class="card">
                        <div class="card-icon"><i class="fas fa-map"></i></div>
                        <h3>APIs de Mapas</h3>
                        <p><strong>Ejemplos:</strong></p>
                        <ul style="margin-top: 0.5rem; padding-left: 1.5rem; color: var(--text-dark);">
                            <li>Google Maps API</li>
                            <li>Leaflet.js</li>
                            <li>Mapbox API</li>
                            <li>OpenStreetMap API</li>
                        </ul>
                        <p style="margin-top: 1rem;">Permiten mostrar mapas interactivos, buscar lugares y calcular rutas.</p>
                    </div>

                    <div class="card">
                        <div class="card-icon"><i class="fas fa-location-arrow"></i></div>
                        <h3>APIs de Geolocalización</h3>
                        <p><strong>Ejemplos:</strong></p>
                        <ul style="margin-top: 0.5rem; padding-left: 1.5rem; color: var(--text-dark);">
                            <li>Geolocation API (Navegador)</li>
                            <li>IP Geolocation API</li>
                            <li>OpenCage Geocoding</li>
                            <li>Here Location Services</li>
                        </ul>
                        <p style="margin-top: 1rem;">Proporcionan coordenadas geográficas y datos de ubicación precisos.</p>
                    </div>

                    <div class="card">
                        <div class="card-icon"><i class="fas fa-road"></i></div>
                        <h3>APIs de Routing</h3>
                        <p><strong>Ejemplos:</strong></p>
                        <ul style="margin-top: 0.5rem; padding-left: 1.5rem; color: var(--text-dark);">
                            <li>Google Directions API</li>
                            <li>Mapbox Directions</li>
                            <li>OSRM (Open Source)</li>
                            <li>GraphHopper</li>
                        </ul>
                        <p style="margin-top: 1rem;">Calculan rutas óptimas entre dos o más puntos con tráfico en tiempo real.</p>
                    </div>
                </div>

                <div class="info-list" style="margin-top: 3rem;">
                    <h2><i class="fas fa-check-circle"></i> Ventajas de Usar APIs</h2>
                    <div class="cards-grid">
                        <div class="card">
                            <h3>⚡ Eficiencia</h3>
                            <p>No necesitas construir funcionalidad desde cero. Aprovechas servicios ya desarrollados y probados.</p>
                        </div>
                        <div class="card">
                            <h3>🔄 Actualización Automática</h3>
                            <p>Los proveedores mantienen y mejoran sus APIs. Tu aplicación se beneficia automáticamente.</p>
                        </div>
                        <div class="card">
                            <h3>🔒 Seguridad</h3>
                            <p>Las APIs profesionales incluyen autenticación, encriptación y protección contra abusos.</p>
                        </div>
                        <div class="card">
                            <h3>📊 Escalabilidad</h3>
                            <p>Maneja grandes volúmenes de datos sin preocuparte por la infraestructura del servidor.</p>
                        </div>
                    </div>
                </div>
            </div>
        `
    },

    claveApi: {
        render: () => `
            <div class="content-section">
                <div class="section-header">
                    <h1>¿Cómo Generar una Clave API?</h1>
                    <p>Guía paso a paso para obtener tu API Key y comenzar a usar servicios de geolocalización</p>
                </div>

                <div class="info-list">
                    <div class="info-item">
                        <h3><i class="fas fa-key"></i> ¿Qué es una API Key?</h3>
                        <p>Una <strong>API Key (clave API)</strong> es un código único que identifica y autentica a tu aplicación cuando hace solicitudes a un servicio API. Es como una "contraseña especial" que permite que tu aplicación acceda a los servicios de forma segura y controlada.</p>
                        <p style="margin-top: 1rem;"><strong>Propósito:</strong> Control de acceso, seguimiento de uso, límites de solicitudes y facturación.</p>
                    </div>
                </div>

                <div class="cards-grid">
                    <div class="card">
                        <div class="card-icon"><i class="fab fa-google"></i></div>
                        <h3>Google Maps API</h3>
                        <p><strong>Pasos para generar tu API Key:</strong></p>
                        <ol style="margin-top: 1rem; padding-left: 1.5rem; color: var(--text-dark); line-height: 2;">
                            <li>Ve a <a href="https://console.cloud.google.com" target="_blank" style="color: var(--primary-color);">Google Cloud Console</a></li>
                            <li>Crea un nuevo proyecto o selecciona uno existente</li>
                            <li>Ve a "APIs y Servicios" → "Biblioteca"</li>
                            <li>Busca y habilita "Maps JavaScript API"</li>
                            <li>Ve a "Credenciales" → "Crear credenciales"</li>
                            <li>Selecciona "Clave de API"</li>
                            <li>¡Listo! Copia tu clave</li>
                        </ol>
                        <p style="margin-top: 1rem; padding: 1rem; background: rgba(0,217,255,0.1); border-radius: 10px;">
                            <strong>💡 Consejo:</strong> Restringe tu clave por dominio o IP para mayor seguridad
                        </p>
                    </div>

                    <div class="card">
                        <div class="card-icon"><i class="fas fa-map"></i></div>
                        <h3>Mapbox API</h3>
                        <p><strong>Pasos para generar tu Access Token:</strong></p>
                        <ol style="margin-top: 1rem; padding-left: 1.5rem; color: var(--text-dark); line-height: 2;">
                            <li>Ve a <a href="https://www.mapbox.com" target="_blank" style="color: var(--primary-color);">Mapbox.com</a></li>
                            <li>Crea una cuenta gratuita</li>
                            <li>Ve al Dashboard</li>
                            <li>En "Access Tokens", verás tu token por defecto</li>
                            <li>O crea un nuevo token personalizado</li>
                            <li>Copia el token para usarlo en tu código</li>
                        </ol>
                        <p style="margin-top: 1rem; padding: 1rem; background: rgba(0,217,255,0.1); border-radius: 10px;">
                            <strong>✨ Ventaja:</strong> 50,000 solicitudes gratis al mes
                        </p>
                    </div>

                    <div class="card">
                        <div class="card-icon"><i class="fas fa-leaf"></i></div>
                        <h3>OpenCage Geocoding API</h3>
                        <p><strong>Pasos para obtener tu API Key:</strong></p>
                        <ol style="margin-top: 1rem; padding-left: 1.5rem; color: var(--text-dark); line-height: 2;">
                            <li>Ve a <a href="https://opencagedata.com" target="_blank" style="color: var(--primary-color);">OpenCageData.com</a></li>
                            <li>Regístrate con tu email</li>
                            <li>Verifica tu correo electrónico</li>
                            <li>Inicia sesión en el Dashboard</li>
                            <li>Tu API Key estará visible inmediatamente</li>
                            <li>¡Comienza a hacer geocoding!</li>
                        </ol>
                        <p style="margin-top: 1rem; padding: 1rem; background: rgba(0,217,255,0.1); border-radius: 10px;">
                            <strong>🎁 Gratis:</strong> 2,500 solicitudes por día sin costo
                        </p>
                    </div>
                </div>

                <div class="code-block" style="margin-top: 3rem;">
                    <h3 style="color: var(--primary-color); margin-bottom: 1rem;"><i class="fas fa-code"></i> Ejemplo de Uso de API Key</h3>
                    <pre>// Google Maps con API Key
const map = new google.maps.Map(document.getElementById('map'), {
    center: {lat: 25.6866, lng: -100.3161},
    zoom: 13
});

// Script en HTML
&lt;script src="https://maps.googleapis.com/maps/api/js?key=TU_API_KEY"&gt;&lt;/script&gt;

// ========================================

// Mapbox con Access Token
mapboxgl.accessToken = 'TU_ACCESS_TOKEN';
const map = new mapboxgl.Map({
    container: 'map',
    style: 'mapbox://styles/mapbox/dark-v11',
    center: [-100.3161, 25.6866],
    zoom: 13
});

// ========================================

// OpenCage Geocoding
const apiKey = 'TU_API_KEY';
const query = 'Saltillo, Coahuila, México';
const url = \`https://api.opencagedata.com/geocode/v1/json?q=\${query}&key=\${apiKey}\`;

fetch(url)
    .then(response => response.json())
    .then(data => {
        console.log(data.results[0].geometry);
    });</pre>
                </div>

                <div class="info-list" style="margin-top: 3rem;">
                    <h2><i class="fas fa-shield-alt"></i> Mejores Prácticas de Seguridad</h2>
                    <div class="info-item">
                        <h3><i class="fas fa-lock"></i> 1. Nunca Expongas tu API Key Públicamente</h3>
                        <p>No subas tu clave a repositorios públicos como GitHub. Usa variables de entorno o archivos de configuración privados.</p>
                    </div>
                    <div class="info-item">
                        <h3><i class="fas fa-filter"></i> 2. Restringe tu API Key</h3>
                        <p>Configura restricciones por dominio (HTTP referrers) o por IP para que solo tu aplicación pueda usarla.</p>
                    </div>
                    <div class="info-item">
                        <h3><i class="fas fa-sync-alt"></i> 3. Rota tus Claves Regularmente</h3>
                        <p>Cambia tus API Keys periódicamente y revoca las claves comprometidas inmediatamente.</p>
                    </div>
                    <div class="info-item">
                        <h3><i class="fas fa-chart-line"></i> 4. Monitorea el Uso</h3>
                        <p>Revisa regularmente las estadísticas de uso para detectar actividad sospechosa o exceso de solicitudes.</p>
                    </div>
                </div>

                <div class="cards-grid" style="margin-top: 3rem;">
                    <div class="card">
                        <h3>🆓 APIs Gratuitas</h3>
                        <p><strong>Para comenzar sin costo:</strong></p>
                        <ul style="margin-top: 0.5rem; padding-left: 1.5rem; color: var(--text-dark);">
                            <li>Leaflet + OpenStreetMap (sin key)</li>
                            <li>Geolocation API (navegador)</li>
                            <li>OpenCage (2,500/día gratis)</li>
                        </ul>
                    </div>
                    <div class="card">
                        <h3>💳 APIs de Pago</h3>
                        <p><strong>Para proyectos profesionales:</strong></p>
                        <ul style="margin-top: 0.5rem; padding-left: 1.5rem; color: var(--text-dark);">
                            <li>Google Maps ($200 crédito inicial)</li>
                            <li>Mapbox (Flexible pricing)</li>
                            <li>Here Technologies (Enterprise)</li>
                        </ul>
                    </div>
                </div>
            </div>
        `
    },

    demo: {
        render: () => `
            <div class="map-section">
                <div class="section-header">
                    <h1>Demo de Geolocalización en Vivo</h1>
                    <p>Experimenta con diferentes métodos de ubicación en tiempo real</p>
                </div>

                <div class="map-controls">
                    <div class="control-card">
                        <h3><i class="fas fa-crosshairs"></i> Mi Ubicación Actual</h3>
                        <button onclick="geoMap.getCurrentLocation()">
                            <i class="fas fa-location-arrow"></i> Obtener Ubicación GPS
                        </button>
                    </div>
                    <div class="control-card">
                        <h3><i class="fas fa-search-location"></i> Buscar Lugar</h3>
                        <input type="text" id="search-input" placeholder="Ej: Saltillo, Coahuila" style="width: 100%; padding: 0.8rem; border: 1px solid rgba(0,217,255,0.3); background: var(--darker-bg); color: var(--text-light); border-radius: 10px; margin-bottom: 0.5rem;">
                        <button onclick="geoMap.searchLocation()">
                            <i class="fas fa-search"></i> Buscar
                        </button>
                    </div>
                    <div class="control-card">
                        <h3><i class="fas fa-map-marker-alt"></i> Marcador Personalizado</h3>
                        <button onclick="geoMap.addCustomMarker()">
                            <i class="fas fa-map-pin"></i> Agregar Marcador
                        </button>
                    </div>
                    <div class="control-card">
                        <h3><i class="fas fa-undo"></i> Restablecer</h3>
                        <button onclick="geoMap.resetMap()">
                            <i class="fas fa-sync-alt"></i> Reiniciar Mapa
                        </button>
                    </div>
                </div>

                <div id="map"></div>

                <div class="location-info">
                    <h3><i class="fas fa-info-circle"></i> Información de Ubicación</h3>
                    <div class="location-data">
                        <div class="data-item">
                            <label>Latitud</label>
                            <span id="lat-value">---</span>
                        </div>
                        <div class="data-item">
                            <label>Longitud</label>
                            <span id="lng-value">---</span>
                        </div>
                        <div class="data-item">
                            <label>Precisión</label>
                            <span id="accuracy-value">---</span>
                        </div>
                        <div class="data-item">
                            <label>Dirección</label>
                            <span id="address-value">---</span>
                        </div>
                    </div>
                    <div style="margin-top: 1.5rem; padding: 1rem; background: rgba(0,217,255,0.05); border-radius: 10px;">
                        <p style="color: var(--text-dark); font-size: 0.95rem;">
                            <i class="fas fa-info-circle" style="color: var(--primary-color);"></i>
                            <strong>Nota:</strong> Esta demo utiliza la API de Geolocalización del navegador y Leaflet.js con OpenStreetMap. 
                            La precisión depende de tu dispositivo y conexión. En dispositivos móviles con GPS, la precisión es de 5-10 metros.
                        </p>
                    </div>
                </div>

                <div class="cards-grid" style="margin-top: 3rem;">
                    <div class="card">
                        <div class="card-icon"><i class="fas fa-info-circle"></i></div>
                        <h3>Tipos de Ubicación</h3>
                        <ul style="padding-left: 1.5rem; color: var(--text-dark); line-height: 2;">
                            <li><strong>GPS:</strong> Máxima precisión en exteriores</li>
                            <li><strong>WiFi:</strong> Buena precisión en áreas urbanas</li>
                            <li><strong>IP:</strong> Ubicación aproximada (ciudad)</li>
                        </ul>
                    </div>
                    <div class="card">
                        <div class="card-icon"><i class="fas fa-cogs"></i></div>
                        <h3>Tecnologías Usadas</h3>
                        <ul style="padding-left: 1.5rem; color: var(--text-dark); line-height: 2;">
                            <li><strong>Leaflet.js:</strong> Librería de mapas</li>
                            <li><strong>OpenStreetMap:</strong> Datos de mapas</li>
                            <li><strong>Nominatim:</strong> Geocodificación</li>
                        </ul>
                    </div>
                    <div class="card">
                        <div class="card-icon"><i class="fas fa-exclamation-triangle"></i></div>
                        <h3>Permisos Requeridos</h3>
                        <ul style="padding-left: 1.5rem; color: var(--text-dark); line-height: 2;">
                            <li>Acceso a ubicación del navegador</li>
                            <li>Conexión a internet activa</li>
                            <li>HTTPS (requerido por navegadores)</li>
                        </ul>
                    </div>
                </div>
            </div>
        `
    }
};