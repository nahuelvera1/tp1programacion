/**
 * Clase Producto - Gestión de productos con descuento
 * Propiedades: Nombre, Precio, Descripción, Marca, porcDescuento
 * Métodos: CalcularDescuento()
 */
class Producto {
    constructor(nombre, marca, precio, descuento, descripcion) {
        this.nombre = nombre;
        this.marca = marca;
        this.precio = precio;
        this.porcDescuento = descuento;
        this.descripcion = descripcion;
    }

    /**
     * Calcula el precio con el descuento aplicado
     * @returns {number} - Precio final después del descuento
     */
    CalcularDescuento() {
        const descuentoMonto = this.precio * (this.porcDescuento / 100);
        const precioFinal = this.precio - descuentoMonto;
        return precioFinal;
    }

    /**
     * Calcula el monto del descuento en dinero
     * @returns {number} - Monto ahorrado
     */
    obtenerMontoDescuento() {
        return this.precio * (this.porcDescuento / 100);
    }

    /**
     * Retorna el HTML de la tarjeta del producto
     * @returns {string} - HTML de la tarjeta
     */
    obtenerHTML() {
        const precioFinal = this.CalcularDescuento();
        const montoDescuento = this.obtenerMontoDescuento();

        const precioOriginalFormato = this.precio.toLocaleString('es-AR', {
            style: 'currency',
            currency: 'ARS'
        });

        const precioFinalFormato = precioFinal.toLocaleString('es-AR', {
            style: 'currency',
            currency: 'ARS'
        });

        const montoDescuentoFormato = montoDescuento.toLocaleString('es-AR', {
            style: 'currency',
            currency: 'ARS'
        });

        return `
            <div class="card-producto">
                <img src="https://via.placeholder.com/500x250?text=${this.nombre}" 
                     alt="${this.nombre}" 
                     class="producto-imagen">
                
                <div class="card-header-producto">
                    <p class="producto-nombre">${this.nombre}</p>
                    <p class="producto-marca">Marca: ${this.marca}</p>
                </div>
                
                <div class="card-body-producto">
                    <div class="info-producto">
                        <span class="info-label-producto">Precio Original:</span>
                        <span class="info-value-producto">${precioOriginalFormato}</span>
                    </div>
                    <div class="info-producto">
                        <span class="info-label-producto">Descuento Aplicado:</span>
                        <span class="info-value-producto">${this.porcDescuento}%</span>
                    </div>
                    <div class="info-producto">
                        <span class="info-label-producto">Monto Ahorrado:</span>
                        <span class="info-value-producto"><strong>${montoDescuentoFormato}</strong></span>
                    </div>
                    
                    <div class="descuento-section">
                        <div class="descuento-label">
                            <span class="glyphicon glyphicon-tag"></span> Precio Final con Descuento:
                        </div>
                        <div class="precio-original">${precioOriginalFormato}</div>
                        <div class="precio-final">${precioFinalFormato}</div>
                        <div class="ahorro-info">¡Ahorra ${montoDescuentoFormato}!</div>
                    </div>
                    
                    <div class="descripcion-box">
                        <div class="descripcion-label">
                            <span class="glyphicon glyphicon-info-sign"></span> Descripción del Producto:
                        </div>
                        <div class="descripcion-texto">${this.descripcion}</div>
                    </div>
                </div>
            </div>
        `;
    }
}

/**
 * Evento para capturar el envío del formulario
 */
document.getElementById('formProducto').addEventListener('submit', function(e) {
    e.preventDefault();

    // Capturar datos del formulario
    const nombre = document.getElementById('nombre').value.trim();
    const marca = document.getElementById('marca').value.trim();
    const precio = parseFloat(document.getElementById('precio').value);
    const descuento = parseFloat(document.getElementById('descuento').value);
    const descripcion = document.getElementById('descripcion').value.trim();

    // Validaciones básicas
    if (!nombre || !marca || !precio || descuento === '' || !descripcion) {
        alert('Por favor, rellene todos los campos correctamente');
        return;
    }

    if (precio <= 0) {
        alert('El precio debe ser mayor a 0');
        return;
    }

    if (descuento < 0 || descuento > 100) {
        alert('El descuento debe estar entre 0 y 100%');
        return;
    }

    // Crear instancia del objeto Producto
    const producto = new Producto(nombre, marca, precio, descuento, descripcion);

    // Mostrar los datos en el contenedor
    const resultContainer = document.getElementById('resultContainer');
    resultContainer.innerHTML = producto.obtenerHTML();

    // Mostrar en consola para verificación
    console.log('Producto registrado:', producto);
    console.log('Precio original:', producto.precio);
    console.log('Precio con descuento:', producto.CalcularDescuento());
    console.log('Monto ahorrado:', producto.obtenerMontoDescuento());

    // Limpiar formulario
    this.reset();
});

/**
 * Inicialización - Cargar datos de ejemplo al cargar la página
 */
window.addEventListener('load', function() {
    console.log('%c✓ Sistema de Gestión de Productos Cargado', 'color: green; font-size: 14px; font-weight: bold');
    console.log('%cEjercicio 3: Gestión de Producto con cálculo de descuento', 'color: blue; font-size: 12px');
});
