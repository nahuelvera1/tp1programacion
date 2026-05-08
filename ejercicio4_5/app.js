/**
 * Clase Empleado - Gestión de recursos humanos
 * Propiedades: Nombre, Apellido, DNI, Dirección, SueldoxHs, PrecioxHs (Horas)
 * Métodos: SalarioxMes() - Calcula el salario mensual
 */
class Empleado {
    constructor(nombre, apellido, dni, direccion, sueldoxHora, horasporMes) {
        this.nombre = nombre;
        this.apellido = apellido;
        this.dni = dni;
        this.direccion = direccion;
        this.SueldoxHs = sueldoxHora;
        this.PrecioxHs = horasporMes; // Horas trabajadas por mes
        this.fechaCreacion = new Date();
    }

    /**
     * Calcula el salario mensual del empleado
     * Fórmula: Sueldo por hora × Horas trabajadas por mes
     * @returns {number} - Salario mensual calculado
     */
    SalarioxMes() {
        return this.SueldoxHs * this.PrecioxHs;
    }

    /**
     * Retorna el HTML de la tarjeta del empleado
     * @returns {string} - HTML de la tarjeta
     */
    obtenerHTML() {
        const salario = this.SalarioxMes();
        const salarioFormato = salario.toLocaleString('es-AR', {
            style: 'currency',
            currency: 'ARS'
        });

        const sueldoFormato = this.SueldoxHs.toLocaleString('es-AR', {
            style: 'currency',
            currency: 'ARS'
        });

        return `
            <div class="card-empleado">
                <div class="card-header-empleado">
                    <h2 class="empleado-nombre">${this.nombre} ${this.apellido}</h2>
                    <p class="empleado-dni">DNI: ${this.dni}</p>
                </div>
                
                <div class="card-body-empleado">
                    <div class="info-empleado">
                        <span class="info-label-empleado">Dirección:</span>
                        <span class="info-value-empleado">${this.direccion}</span>
                    </div>
                    <div class="info-empleado">
                        <span class="info-label-empleado">Sueldo x Hora:</span>
                        <span class="info-value-empleado">${sueldoFormato}</span>
                    </div>
                    <div class="info-empleado">
                        <span class="info-label-empleado">Horas x Mes:</span>
                        <span class="info-value-empleado">${this.PrecioxHs}</span>
                    </div>
                    <div class="info-empleado">
                        <span class="info-label-empleado">Fecha de Creación:</span>
                        <span class="info-value-empleado">${this.fechaCreacion.toLocaleDateString('es-AR')}</span>
                    </div>
                    
                    <div class="salario-section">
                        <div class="salario-label">💰 SALARIO MENSUAL</div>
                        <div class="salario-monto">${salarioFormato}</div>
                    </div>
                </div>
            </div>
        `;
    }
}

// Array global para almacenar empleados
let Empleados = [];

/**
 * Evento para capturar el envío del formulario
 */
document.getElementById('formEmpleado').addEventListener('submit', function(e) {
    e.preventDefault();

    // Capturar datos del formulario
    const nombre = document.getElementById('nombre').value.trim();
    const apellido = document.getElementById('apellido').value.trim();
    const dni = document.getElementById('dni').value.trim();
    const direccion = document.getElementById('direccion').value.trim();
    const sueldo = parseFloat(document.getElementById('sueldo').value);
    const horas = parseFloat(document.getElementById('horas').value);

    // Validaciones básicas
    if (!nombre || !apellido || !dni || !direccion || !sueldo || !horas) {
        alert('Por favor, rellene todos los campos correctamente');
        return;
    }

    if (sueldo <= 0 || horas <= 0) {
        alert('El sueldo y las horas deben ser mayores a 0');
        return;
    }

    // Verificar que el DNI no esté duplicado
    if (Empleados.some(emp => emp.dni === dni)) {
        alert('Ya existe un empleado con este DNI');
        return;
    }

    // Crear instancia del objeto Empleado
    const empleado = new Empleado(nombre, apellido, dni, direccion, sueldo, horas);

    // Agregar al array de empleados
    Empleados.push(empleado);

    // Mostrar los datos en el contenedor
    const empleadoInfo = document.getElementById('empleadoInfo');
    empleadoInfo.innerHTML = empleado.obtenerHTML();

    // Actualizar la tabla
    actualizarTabla();

    // Mostrar en consola para verificación
    console.log('%c=== NUEVO EMPLEADO REGISTRADO ===', 'color: green; font-size: 14px; font-weight: bold');
    console.log('Empleado:', empleado);
    console.log('Salario Mensual:', empleado.SalarioxMes());
    console.log('%c=== LISTA DE TODOS LOS EMPLEADOS ===', 'color: blue; font-size: 14px; font-weight: bold');
    console.table(Empleados);

    // Limpiar formulario
    this.reset();
    document.getElementById('nombre').focus();
});

/**
 * Actualiza la tabla HTML con todos los empleados registrados
 */
function actualizarTabla() {
    const tablaCuerpo = document.getElementById('tablaCuerpo');

    if (Empleados.length === 0) {
        tablaCuerpo.innerHTML = `
            <tr>
                <td colspan="7" class="text-center text-muted">
                    No hay empleados registrados aún
                </td>
            </tr>
        `;
        return;
    }

    let html = '';
    Empleados.forEach((empleado, index) => {
        const salario = empleado.SalarioxMes();
        const salarioFormato = salario.toLocaleString('es-AR', {
            style: 'currency',
            currency: 'ARS'
        });

        const sueldoFormato = empleado.SueldoxHs.toLocaleString('es-AR', {
            style: 'currency',
            currency: 'ARS'
        });

        html += `
            <tr>
                <td>${empleado.nombre}</td>
                <td>${empleado.apellido}</td>
                <td>${empleado.dni}</td>
                <td>${empleado.direccion}</td>
                <td>${sueldoFormato}</td>
                <td>${empleado.PrecioxHs}</td>
                <td><strong>${salarioFormato}</strong></td>
            </tr>
        `;
    });

    tablaCuerpo.innerHTML = html;
}

/**
 * Inicialización - Cargar datos de ejemplo al cargar la página
 */
window.addEventListener('load', function() {
    console.log('%c✓ Sistema de Gestión de Empleados Cargado', 'color: green; font-size: 14px; font-weight: bold');
    console.log('%cEjercicios 4 y 5: Gestión de Empleados con cálculo de salario', 'color: blue; font-size: 12px');
    
    // Crear algunos empleados de ejemplo automáticamente
    const empleadosEjemplo = [
        new Empleado('María', 'García', '12345678', 'Calle Principal 123', 50, 160),
        new Empleado('Carlos', 'López', '87654321', 'Avenida Central 456', 55, 160),
        new Empleado('Ana', 'Martínez', '11223344', 'Calle Secundaria 789', 48, 160)
    ];

    Empleados = empleadosEjemplo;
    actualizarTabla();

    console.log('%c✓ Empleados de ejemplo cargados', 'color: green; font-size: 12px');
    console.table(Empleados);
});
