/*
 * app.js - Aplicación web para mostrar las ciudades de Japón
 * Este archivo contiene el array de objetos JapanCitys y la lógica para renderizar las cards
 */

// Array de objetos con los datos de 6 ciudades reales de Japón
// Datos obtenidos de fuentes oficiales y estadísticas actualizadas
const JapanCitys = [
    {
        nombre: "Tokyo",
        poblacion: "14,254,039",
        area: "2,194 km²",
        imagenUrl: "https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?w=800&q=80",
        altitud: "40 m",
        clima: "Humido Subtropical"
    },
    {
        nombre: "Yokohama",
        poblacion: "3,772,726",
        area: "437 km²",
        imagenUrl: "https://images.unsplash.com/photo-1542051841857-5f90071e7989?w=800&q=80",
        altitud: "10 m",
        clima: "Humido Subtropical"
    },
    {
        nombre: "Osaka",
        poblacion: "2,788,758",
        area: "225 km²",
        imagenUrl: "https://images.unsplash.com/photo-1590559899731-a382839e5549?w=800&q=80",
        altitud: "12 m",
        clima: "Humido Subtropical"
    },
    {
        nombre: "Nagoya",
        poblacion: "2,303,004",
        area: "326 km²",
        imagenUrl: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTwCMM8I2DXXkNzuETtJHCdfxex7xjh7l8oIw&s",
        altitud: "13 m",
        clima: "Humido Subtropical"
    },
    {
        nombre: "Kyoto",
        poblacion: "1,463,723",
        area: "828 km²",
        imagenUrl: "https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?w=800&q=80",
        altitud: "51 m",
        clima: "Humido Subtropical"
    },
    {
        nombre: "Hiroshima",
        poblacion: "1,174,414",
        area: "907 km²",
        imagenUrl: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSgLX4C70dQXwqScfzkXeStE5Q3y2xwtjkffw&s",
        altitud: "13 m",
        clima: "Humido Subtropical"
    }
];

/**
 * Función para formatear los números de población con separador de miles
 * @param {string} numero - Número en formato string
 * @returns {string} Número formateado con comas
 */
function formatearNumero(numero) {
    return numero.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");
}

/**
 * Función para crear el HTML de una card de ciudad
 * @param {Object} ciudad - Objeto con los datos de la ciudad
 * @returns {string} HTML de la card
 */
function crearCardCiudad(ciudad) {
    // Creamos el template de la card usando innerHTML
    const cardHTML = `
        <div class="col-md-4 col-sm-6">
            <div class="card city-card h-100">
                <img src="${ciudad.imagenUrl}" 
                     alt="Ciudad de ${ciudad.nombre}" 
                     class="city-card-img"
                     onerror="this.src='https://via.placeholder.com/400x300?text=${ciudad.nombre}'">
                <div class="card-body city-card-body">
                    <h3 class="city-name">${ciudad.nombre}</h3>
                    <div class="city-details">
                        <div class="detail-item">
                            <span class="city-info-label">Población:</span>
                            <span class="city-info-value">${formatearNumero(ciudad.poblacion)} habitantes</span>
                        </div>
                        <div class="detail-item">
                            <span class="city-info-label">Área:</span>
                            <span class="city-info-value">${ciudad.area}</span>
                        </div>
                        <div class="detail-item">
                            <span class="city-info-label">Altitud:</span>
                            <span class="city-info-value">${ciudad.altitud}</span>
                        </div>
                        <div class="detail-item">
                            <span class="city-info-label">Clima:</span>
                            <span class="city-info-value">${ciudad.clima}</span>
                        </div>
                    </div>
                    <div class="climate-badge">
                        ${ciudad.clima}
                    </div>
                </div>
            </div>
        </div>
    `;
    return cardHTML;
}

/**
 * Función principal para renderizar todas las ciudades en el contenedor
 * Utiliza innerHTML para insertar las cards en el DOM
 */
function renderizarCiudades() {
    // Obtenemos el contenedor donde se mostrarán las cards
    const container = document.getElementById('cities-container');
    
    // Verificamos que el contenedor existe
    if (!container) {
        console.error('Error: No se encontró el contenedor de ciudades');
        return;
    }

    // Creamos un array con el HTML de todas las cards
    const cardsHTML = JapanCitys.map(ciudad => crearCardCiudad(ciudad));
    
    // Unimos todos los elementos del array en un solo string
    // y usamos innerHTML para insertarlo en el contenedor
    container.innerHTML = cardsHTML.join('');
}

// Evento que se ejecuta cuando el DOM está completamente cargado
document.addEventListener('DOMContentLoaded', function() {
    // Llamamos a la función para renderizar las ciudades
    renderizarCiudades();
    
    // Mostramos un mensaje en la consola
    console.log('Aplicación de ciudades de Japón cargada correctamente');
    console.log(`Se han cargado ${JapanCitys.length} ciudades`);
});