/*
 * Clase Coche - Gestión de vehículos
 * Propiedades: Marca, Modelo, Año, Color, Estado, Precio
 * Métodos: calcEdad()
 */
class Coche {
    constructor(marca, modelo, ano, color, estado, precio) {
        this.marca = marca;
        this.modelo = modelo;
        this.ano = ano;
        this.color = color;
        this.estado = estado;
        this.precio = precio;
    }

    /**
     * Calcula la edad del vehículo basándose en la fecha actual
     * @returns {number} - La edad del vehículo en años
     */
    calcEdad() {
        const fechaActual = new Date();
        const anoActual = fechaActual.getFullYear();
        const edad = anoActual - this.ano;
        return edad;
    }

    /**
     * Obtiene el color CSS correspondiente al estado del vehículo
     * @returns {string} - Clase CSS del estado
     */
    getEstadoClase() {
        const estadoMapa = {
            'Excelente': 'estado-excelente',
            'Bueno': 'estado-bueno',
            'Regular': 'estado-regular',
            'Pobre': 'estado-pobre'
        };
        return estadoMapa[this.estado] || '';
    }

    /**
     * Retorna el HTML de la tarjeta del vehículo
     * @returns {string} - HTML de la tarjeta
     */
    obtenerHTML() {
        const edad = this.calcEdad();
        const estadoClase = this.getEstadoClase();
        const precioFormato = this.precio.toLocaleString('es-AR', { 
            style: 'currency', 
            currency: 'ARS' 
        });

        return `
            <div class="card-vehiculo">
                <img src="https://via.placeholder.com/500x300?text=${this.marca}+${this.modelo}" 
                     alt="${this.marca} ${this.modelo}" 
                     class="vehiculo-imagen">
                
                <div class="card-header">
                    <h2>${this.marca} ${this.modelo}</h2>
                </div>
                
                <div class="card-body">
                    <div class="info-row">
                        <span class="info-label">Año:</span>
                        <span class="info-value">${this.ano}</span>
                    </div>
                    <div class="info-row">
                        <span class="info-label">Color:</span>
                        <span class="info-value">${this.color}</span>
                    </div>
                    <div class="info-row">
                        <span class="info-label">Estado:</span>
                        <span class="info-value ${estadoClase}">${this.estado}</span>
                    </div>
                    <div class="info-row">
                        <span class="info-label">Precio:</span>
                        <span class="info-value"><strong>${precioFormato}</strong></span>
                    </div>
                    
                    <div class="edad-info">
                        <h3>Antigüedad del Vehículo</h3>
                        <p>El vehículo tiene <span class="edad-valor">${edad}</span> 
                           año${edad !== 1 ? 's' : ''}</p>
                    </div>
                </div>
            </div>
        `;
    }
}

/*
 * Evento para capturar el envío del formulario
 */
document.getElementById('formCoche').addEventListener('submit', function(e) {
    e.preventDefault();

    // Capturar datos del formulario
    const marca = document.getElementById('marca').value.trim();
    const modelo = document.getElementById('modelo').value.trim();
    const ano = parseInt(document.getElementById('ano').value);
    const color = document.getElementById('color').value.trim();
    const estado = document.getElementById('estado').value;
    const precio = parseFloat(document.getElementById('precio').value);

    // Validaciones básicas
    if (!marca || !modelo || !ano || !color || !estado || !precio) {
        alert('Por favor, rellene todos los campos correctamente');
        return;
    }

    if (ano < 1886 || ano > new Date().getFullYear()) {
        alert('Ingrese un año de fabricación válido');
        return;
    }

    if (precio < 0) {
        alert('El precio no puede ser negativo');
        return;
    }

    // Crear instancia del objeto Coche
    const coche = new Coche(marca, modelo, ano, color, estado, precio);

    // Mostrar los datos en el contenedor
    const resultContainer = document.getElementById('resultContainer');
    resultContainer.innerHTML = coche.obtenerHTML();

    // Mostrar en consola para verificación
    console.log('Vehículo registrado:', coche);
    console.log('Edad del vehículo:', coche.calcEdad(), 'años');

    // Limpiar formulario
    this.reset();
});

/*
 * Inicialización - Cargar datos de ejemplo al cargar la página
 */
window.addEventListener('load', function() {
    console.log('%c✓ Sistema de Gestión de Vehículos Cargado', 'color: green; font-size: 14px; font-weight: bold');
    console.log('%cEjercicio 1 y 2: Gestión de Coche con cálculo de antigüedad', 'color: blue; font-size: 12px');
});
