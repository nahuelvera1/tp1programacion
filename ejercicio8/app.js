/* ============================================
   CLASES DEL SISTEMA
   ============================================ */

/**
 * Clase Usuario - Representa un usuario del sistema
 * Atributos: nombreUsuario, contraseña, fechaCreacion
 */
class Usuario {
    constructor(nombreUsuario, contraseña) {
        this.nombreUsuario = nombreUsuario;
        this.contraseña = contraseña;
        this.fechaCreacion = new Date(); // Se guarda la fecha de creación automáticamente
    }
}

/**
 * Clase Contacto - Representa un contacto de la agenda telefónica
 * Atributos: nomyApe, teléfono, dirección, email
 */
class Contacto {
    constructor(nomyApe, telefono, direccion, email) {
        this.nomyApe = nomyApe;
        this.telefono = telefono;
        this.direccion = direccion;
        this.email = email;
    }

    /**
     * Método que genera el HTML de una fila para la tabla
     * Usa innerHTML para insertar los datos del contacto
     * @returns {string} - HTML de la fila
     */
    obtenerFilaHTML() {
        return `
            <tr>
                <td>${this.nomyApe}</td>
                <td>${this.telefono}</td>
                <td>${this.direccion}</td>
                <td>${this.email}</td>
            </tr>
        `;
    }
}

/* ============================================
   DATOS PRECARGADOS (Simulación de API)
   ============================================ */

/**
 * Array de objetos Usuario - Usuarios del sistema
 * Credenciales para probar el login
 */
const Usuarios = [
    new Usuario('admin', '1234'),
    new Usuario('usuario1', 'pass123'),
    new Usuario('usuario2', 'password456')
];

/**
 * Array de objetos Contacto - Contactos precargados de la agenda
 * Simula los datos que vendría de una API
 */
let Contactos = [
    new Contacto('Juan Pérez', '+54 9 11 1234-5678', 'Calle Principal 123', 'juan@gmail.com'),
    new Contacto('María García', '+54 9 11 2345-6789', 'Avenida Central 456', 'maria@gmail.com'),
    new Contacto('Carlos López', '+54 9 11 3456-7890', 'Calle Secundaria 789', 'carlos@gmail.com'),
    new Contacto('Ana Martínez', '+54 9 11 4567-8901', 'Calle Terciaria 101', 'ana@gmail.com')
];

/* ============================================
   FUNCIONES DE LOGIN
   ============================================ */

/**
 * Función que valida las credenciales del usuario
 * Compara el usuario y contraseña con los del array de Usuarios
 * @param {string} usuario - Nombre de usuario
 * @param {string} contrasena - Contraseña del usuario
 * @returns {boolean} - True si las credenciales son válidas, False si no
 */
function validarCredenciales(usuario, contrasena) {
    // Busca un usuario que coincida con el nombre y contraseña
    const usuarioValido = Usuarios.find(u => 
        u.nombreUsuario === usuario && u.contraseña === contrasena
    );
    // Retorna true si encontró un usuario, false si no
    return usuarioValido !== undefined;
}

/**
 * Evento que se ejecuta cuando se envía el formulario de login
 * Valida las credenciales y redirige a la página de agenda si son correctas
 */
if (document.getElementById('formLogin')) {
    document.getElementById('formLogin').addEventListener('submit', function(e) {
        // Evita que el formulario se envíe de forma tradicional
        e.preventDefault();

        // Obtiene los valores del formulario
        const usuario = document.getElementById('usuario').value.trim();
        const contrasena = document.getElementById('contrasena').value;

        // Validación: verifica que ambos campos estén llenos
        if (!usuario || !contrasena) {
            alert('Por favor, ingrese usuario y contraseña');
            return;
        }

        // Valida las credenciales
        if (validarCredenciales(usuario, contrasena)) {
            // Guarda el usuario en sessionStorage para mantener la sesión
            sessionStorage.setItem('usuarioActual', usuario);
            sessionStorage.setItem('fechaLogin', new Date().toLocaleString('es-AR'));

            // Mensaje en consola
            console.log('%c✓ Login exitoso', 'color: green; font-size: 14px; font-weight: bold');
            console.log(`Usuario: ${usuario}`);
            console.log(`Fecha de acceso: ${sessionStorage.getItem('fechaLogin')}`);

            // Redirige a la página de agenda
            window.location.href = 'agenda.html';
        } else {
            // Credenciales incorrectas
            alert('Usuario o contraseña incorrectos');
            console.warn('❌ Intento de login fallido');
            // Limpia el campo de contraseña
            document.getElementById('contrasena').value = '';
        }
    });
}

/* ============================================
   FUNCIONES DE LA AGENDA
   ============================================ */

/**
 * Función que verifica si el usuario está autenticado
 * Si no hay sesión, redirige al login
 */
function verificarAutenticacion() {
    // Obtiene el usuario actual del sessionStorage
    const usuario = sessionStorage.getItem('usuarioActual');
    
    // Si no hay usuario en sesión, redirige al login
    if (!usuario) {
        window.location.href = 'login.html';
        return;
    }

    // Muestra el nombre del usuario en la barra de navegación
    if (document.getElementById('usuarioActual')) {
        document.getElementById('usuarioActual').textContent = usuario;
    }
}

/**
 * Función que cierra la sesión del usuario
 * Limpia el sessionStorage y redirige al login
 */
function cerrarSesion() {
    // Pregunta confirmación antes de cerrar
    if (confirm('¿Desea cerrar sesión?')) {
        console.log('%c✓ Sesión cerrada', 'color: green; font-size: 14px; font-weight: bold');
        
        // Limpia todos los datos de sesión
        sessionStorage.clear();
        
        // Redirige al login
        window.location.href = 'login.html';
    }
}

/**
 * Función que actualiza la tabla de contactos
 * Usa innerHTML para insertar las filas de la tabla
 */
function actualizarTablaContactos() {
    // Obtiene el elemento tbody de la tabla
    const tablaContactos = document.getElementById('tablaContactos');

    // Si no hay contactos, muestra un mensaje
    if (Contactos.length === 0) {
        tablaContactos.innerHTML = `
            <tr>
                <td colspan="4" class="text-center text-muted">
                    No hay contactos aún. ¡Agrega el primero!
                </td>
            </tr>
        `;
        return;
    }

    // Genera el HTML de todas las filas de contactos
    let html = '';
    Contactos.forEach((contacto) => {
        // Concatena cada fila usando el método de la clase Contacto
        html += contacto.obtenerFilaHTML();
    });

    // Inserta el HTML en la tabla usando innerHTML
    tablaContactos.innerHTML = html;
}

/**
 * Evento que se ejecuta cuando se envía el formulario de contacto
 * Crea un nuevo contacto y lo agrega a la lista
 */
if (document.getElementById('formContacto')) {
    document.getElementById('formContacto').addEventListener('submit', function(e) {
        // Evita que el formulario se envíe de forma tradicional
        e.preventDefault();

        // Obtiene los valores del formulario
        const nomyape = document.getElementById('nomyape').value.trim();
        const telefono = document.getElementById('telefono').value.trim();
        const direccion = document.getElementById('direccion').value.trim();
        const email = document.getElementById('email').value.trim();

        // Validación: verifica que todos los campos estén llenos
        if (!nomyape || !telefono || !direccion || !email) {
            alert('Por favor, complete todos los campos');
            return;
        }

        // Validación de formato de email usando expresión regular
        const regexEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!regexEmail.test(email)) {
            alert('Por favor, ingrese un email válido');
            return;
        }

        // Crea un nuevo objeto Contacto con los datos del formulario
        const nuevoContacto = new Contacto(nomyape, telefono, direccion, email);

        // Agrega el nuevo contacto al array de Contactos
        Contactos.push(nuevoContacto);

        // Actualiza la tabla con los nuevos datos usando innerHTML
        actualizarTablaContactos();

        // Mensajes en consola
        console.log('%c=== NUEVO CONTACTO AGREGADO ===', 'color: green; font-size: 14px; font-weight: bold');
        console.log('Contacto:', nuevoContacto);
        console.log('%c=== LISTA DE TODOS LOS CONTACTOS ===', 'color: blue; font-size: 14px; font-weight: bold');
        console.table(Contactos);

        // Muestra confirmación al usuario
        alert(`Contacto de ${nomyape} agregado exitosamente`);

        // Limpia el formulario
        this.reset();
        // Enfoca el primer campo para seguir agregando
        document.getElementById('nomyape').focus();
    });
}

/* ============================================
   INICIALIZACIÓN
   ============================================ */

/**
 * Evento que se ejecuta cuando carga la página
 * Determina qué página es y ejecuta las funciones correspondientes
 */
window.addEventListener('load', function() {
    // Verifica si estamos en la página de agenda (tiene el elemento usuarioActual)
    if (document.getElementById('usuarioActual')) {
        // Verifica autenticación y carga los contactos
        verificarAutenticacion();
        actualizarTablaContactos();

        // Mensajes de inicio
        console.log('%c✓ Sistema de Agenda Telefónica Cargado', 'color: green; font-size: 14px; font-weight: bold');
        console.log('%cEjercicio 8: Agenda Telefónica con Login', 'color: blue; font-size: 12px');
        console.log('%c=== USUARIOS DEL SISTEMA ===', 'color: purple; font-size: 12px; font-weight: bold');
        console.table(Usuarios);
        console.log('%c=== CONTACTOS PRECARGADOS ===', 'color: purple; font-size: 12px; font-weight: bold');
        console.table(Contactos);
    } else {
        // Estamos en la página de login
        console.log('%c✓ Página de Login Cargada', 'color: green; font-size: 14px; font-weight: bold');
        console.log('%cEjercicio 8: Sistema de Autenticación', 'color: blue; font-size: 12px');
        
        // Enfoca el campo de usuario al cargar
        document.getElementById('usuario').focus();
    }
});

/**
 * Evento que intercepta Ctrl+R para proteger la página de agenda
 * Si no hay sesión, redirige al login
 */
document.addEventListener('keydown', function(e) {
    if ((e.ctrlKey || e.metaKey) && e.key === 'r') {
        // Solo permite refrescar si hay sesión activa
        if (!sessionStorage.getItem('usuarioActual') && window.location.pathname.includes('agenda')) {
            e.preventDefault();
            window.location.href = 'login.html';
        }
    }
});