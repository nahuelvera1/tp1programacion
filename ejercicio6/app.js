/**
 * Clase Libro - Gestión de biblioteca
 * Propiedades: Titulo, Autor, Genero, AñoPublicacion
 */
class Libro {
    constructor(titulo, autor, genero, anoPublicacion) {
        this.titulo = titulo;
        this.autor = autor;
        this.genero = genero;
        this.anoPublicacion = anoPublicacion;
    }

    /**
     * Obtiene una clase CSS basada en el género
     * @returns {string} - Clase CSS del género
     */
    getClaseGenero() {
        const generoNormalizado = this.genero.toLowerCase().replace(' ', '-');
        return `libro-genero genero-${generoNormalizado}`;
    }

    /**
     * Retorna el HTML del elemento de lista del libro
     * @returns {string} - HTML del elemento
     */
    obtenerHTML() {
        return `
            <li class="libro-item">
                <p class="libro-titulo">${this.titulo}</p>
                <ul class="libro-ul">
                    <li class="libro-li libro-autor">${this.autor}</li>
                    <li class="libro-li">
                        <span class="${this.getClaseGenero()}">${this.genero}</span>
                        <span class="libro-año">${this.anoPublicacion}</span>
                    </li>
                </ul>
            </li>
        `;
    }
}

// Array global para almacenar libros
let LibrosTotales = [];

/**
 * Evento para capturar el envío del formulario
 */
document.getElementById('formLibro').addEventListener('submit', function(e) {
    e.preventDefault();

    // Capturar datos del formulario
    const titulo = document.getElementById('titulo').value.trim();
    const autor = document.getElementById('autor').value.trim();
    const genero = document.getElementById('genero').value;
    const año = parseInt(document.getElementById('año').value);

    // Validaciones básicas
    if (!titulo || !autor || !genero || !año) {
        alert('Por favor, rellene todos los campos correctamente');
        return;
    }

    if (año < 0 || año > new Date().getFullYear()) {
        alert('Ingrese un año de publicación válido');
        return;
    }

    // Crear instancia del objeto Libro
    const libro = new Libro(titulo, autor, genero, año);

    // Agregar al array de libros
    LibrosTotales.push(libro);

    // Actualizar la visualización
    actualizarListaLibros();

    // Mostrar en consola para verificación
    console.log('%c=== NUEVO LIBRO AGREGADO ===', 'color: green; font-size: 14px; font-weight: bold');
    console.log('Libro:', libro);
    console.log('%c=== TODOS LOS LIBROS EN LA BIBLIOTECA ===', 'color: blue; font-size: 14px; font-weight: bold');
    console.table(LibrosTotales);

    // Limpiar formulario
    this.reset();
    document.getElementById('titulo').focus();
});

/**
 * Actualiza la lista de libros en la página
 */
function actualizarListaLibros() {
    const librosList = document.getElementById('librosList');

    if (LibrosTotales.length === 0) {
        librosList.innerHTML = `
            <div class="empty-message">
                <div class="empty-icon">📚</div>
                <p>No hay libros registrados aún</p>
                <p style="font-size: 12px;">Utiliza el formulario para agregar libros a la biblioteca</p>
            </div>
        `;
        return;
    }

    // Mostrar contador
    let html = `
        <div class="libros-counter">
            <p>Total de Libros en la Biblioteca: <span class="counter-number">${LibrosTotales.length}</span></p>
        </div>
        <ul class="libros-ul">
    `;

    // Agregar cada libro
    LibrosTotales.forEach((libro, index) => {
        html += libro.obtenerHTML();
    });

    html += '</ul>';

    librosList.innerHTML = html;
}

/**
 * Inicialización - Cargar datos de ejemplo al cargar la página
 */
window.addEventListener('load', function() {
    console.log('%c✓ Sistema de Gestión de Biblioteca Cargado', 'color: green; font-size: 14px; font-weight: bold');
    console.log('%cEjercicio 6: Gestión de Libros en una Biblioteca', 'color: blue; font-size: 12px');
    
    // Crear algunos libros de ejemplo automáticamente
    const librosEjemplo = [
        new Libro('El Quijote', 'Miguel de Cervantes', 'Ficción', 1605),
        new Libro('Cien Años de Soledad', 'Gabriel García Márquez', 'Ficción', 1967),
        new Libro('1984', 'George Orwell', 'Ciencia Ficción', 1949),
        new Libro('Harry Potter y la Piedra Filosofal', 'J.K. Rowling', 'Fantasía', 1997),
        new Libro('Sherlock Holmes: El Sabueso de los Baskerville', 'Arthur Conan Doyle', 'Misterio', 1901),
        new Libro('El Silmarillion', 'J.R.R. Tolkien', 'Fantasía', 1977)
    ];

    LibrosTotales = librosEjemplo;
    actualizarListaLibros();

    console.log('%c✓ Libros de ejemplo cargados', 'color: green; font-size: 12px');
    console.table(LibrosTotales);
});
