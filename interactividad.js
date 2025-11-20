/**
 * ****************************************
 * D. ARCHIVO JAVASCRIPT EXTERNO: interactividad.js
 * ****************************************
 */

// A. Estructura de Datos (Array de Objetos) para 5 Productos
const productos = [
    {
        id: 1,
        nombre: "Cyberpunk 2077 - Edición Fantasma",
        descripcion_corta: "Juego de rol de acción y aventura ambientado en la megalópolis futurista de Night City. Incluye la expansión Phantom Liberty.",
        precio: 49.99, // Dólares
        stock: 12,
        ruta_imagen_principal: "img/Cyberpunk2077.jpg",
    },
    {
        id: 2,
        nombre: "Elden Ring - Deluxe Edition",
        descripcion_corta: "Épico juego de fantasía y acción RPG. Explora el vasto mundo abierto, derrota jefes legendarios y descubre los secretos del Árbol Áureo.",
        precio: 59.99,
        stock: 5,
        ruta_imagen_principal: "img/eldenring.jpg",
    },
    {
        id: 3,
        nombre: "The Witcher 3: Wild Hunt - GOTY",
        descripcion_corta: "Conviértete en Geralt de Rivia, un cazador de monstruos a sueldo. La Edición Juego del Año incluye todas las expansiones y contenidos extra.",
        precio: 19.99,
        stock: 25,
        ruta_imagen_principal: "img/witcher.jpg",
    },
    {
        id: 4,
        nombre: "Resident Evil 4 (Remake)",
        descripcion_corta: "El clásico de survival horror totalmente reimaginado y modernizado. Experimenta una historia reestructurada y un motor gráfico impresionante.",
        precio: 35.50,
        stock: 8,
        ruta_imagen_principal: "img/res4.jpg",
    },
    {
        id: 5,
        nombre: "Red Dead Redemption 2 - Ultimate",
        descripcion_corta: "Una épica historia sobre la vida en Estados Unidos en los albores de la era moderna. Incluye contenido exclusivo para el modo historia y online.",
        precio: 29.99,
        stock: 15,
        ruta_imagen_principal: "img/rdr.jpg",
    },
];

let productoActual = productos[0]; // Guarda el objeto del producto actualmente visible
let intervaloCambioAutomatico; // Para el punto de cambio automático

// ****************************************
// FUNCIONES DE MANIPULACIÓN DEL DOM Y LÓGICA
// ****************************************

/**
 * Función para actualizar toda la sección principal con los datos de un producto.
 * @param {object} producto - El objeto del producto a mostrar.
 */
/**
 * Función para actualizar toda la sección principal con los datos de un producto.
 * @param {object} producto - El objeto del producto a mostrar.
 */
function actualizarDetalleProducto(producto) {
    const detalleElement = document.getElementById('detalle-producto');
    const imagenPrincipal = document.getElementById('imagen-principal');

    // 1. Iniciar Animación de Fade-Out del contenido (F. Integrar Animación)
    detalleElement.classList.remove('fade-in');
    imagenPrincipal.classList.add('imagen-oculta'); // Oculta la imagen suavemente

    // Esperar a que la imagen se haya ocultado (0.4s, según el CSS)
    setTimeout(() => {
        // Asignar el producto nuevo y actualizar el estado
        productoActual = producto;
        
        // 2. Realizar el cambio de contenido mientras está oculto
        document.getElementById('nombre-producto').textContent = producto.nombre;
        document.getElementById('descripcion-corta').textContent = producto.descripcion_corta;
        document.getElementById('precio-producto').textContent = `$${producto.precio.toFixed(2)}`;
        document.getElementById('stock-cantidad').textContent = producto.stock;
        
        // ** CAMBIO DE IMAGEN **: Se cambia la fuente de la imagen.
        imagenPrincipal.src = producto.ruta_imagen_principal; 
        
        // Restablecer el selector de cantidad
        document.getElementById('cantidad-input').value = 1; 

        // Actualizar la clase 'active' en las miniaturas
        document.querySelectorAll('.miniatura').forEach(img => {
            img.classList.remove('active');
            if (parseInt(img.dataset.id) === producto.id) {
                img.classList.add('active');
            }
        });

        // 3. Re-añadir las clases para el Fade-In
        detalleElement.classList.add('fade-in'); // Muestra la info de texto suavemente
        imagenPrincipal.classList.remove('imagen-oculta'); // Muestra la imagen suavemente
        
    }, 400); // El tiempo de espera debe coincidir con la duración de la transición CSS (0.4s)
}

/**
 * Función que genera y renderiza las miniaturas de la Mini-Galería.
 * B. Diseño un SPA simulado ("Single Page Application")
 */
function renderizarMiniGaleria() {
    const galeria = document.getElementById('mini-galeria');
    galeria.innerHTML = ''; // Limpiar galería

    productos.forEach((p, index) => {
        const img = document.createElement('img');
        img.src = p.ruta_imagen_principal;
        img.alt = p.nombre;
        img.className = 'miniatura';
        img.dataset.id = p.id;
        
        // Selector de Producto (Mini-Galería): Al hacer clic
        img.addEventListener('click', () => {
            detenerCambioAutomatico(); // Detener el ciclo al interactuar
            actualizarDetalleProducto(p);
        });

        // Funcionalidad de Stock (OnMouseOver) - Requisito del Caso de Estudio
        img.addEventListener('mouseover', () => mostrarStockTooltip(p));
        img.addEventListener('mouseout', ocultarStockTooltip);

        // Si es el primer producto, lo activa visualmente (3.1. Estructura)
        if (index === 0) {
            img.classList.add('active');
        }

        galeria.appendChild(img);
    });
}

// ****************************************
// LÓGICA DEL CASO DE ESTUDIO Y TABLA
// ****************************************

// Funcionalidad de Stock (Requisito: Mostrar stock exacto en Over)
function mostrarStockTooltip(producto) {
    const mensajeElement = document.getElementById('stock-mensaje');
    mensajeElement.textContent = `¡Quedan ${producto.stock} unidades!`;
    // Simular que el mensaje aparece junto al botón/nombre, pero lo hacemos visible en la UI
    mensajeElement.classList.remove('stock-oculto');
}

function ocultarStockTooltip() {
    document.getElementById('stock-mensaje').classList.add('stock-oculto');
}

/**
 * 3.1. Interacción con el Selector de Cantidad (Incrementar/Decrementar)
 * @param {number} cambio - Cantidad a sumar o restar (+1 o -1).
 */
function manejarCantidad(cambio) {
    const cantidadInput = document.getElementById('cantidad-input');
    let cantidadActual = parseInt(cantidadInput.value);
    
    cantidadActual += cambio;
    
    // Validación: La cantidad no puede ser menor a 1
    if (cantidadActual < 1) {
        cantidadActual = 1;
    }
    
    // Validación: La cantidad no puede ser mayor al 'stock' disponible
    if (cantidadActual > productoActual.stock) {
        cantidadActual = productoActual.stock;
        alert(`Solo quedan ${productoActual.stock} unidades en stock.`);
    }

    cantidadInput.value = cantidadActual;
}


// Función para iniciar el cambio automático de productos
function iniciarCambioAutomatico() {
    let indice = 0;
    // Detener por si ya estaba activo
    if (intervaloCambioAutomatico) clearInterval(intervaloCambioAutomatico); 
    
    intervaloCambioAutomatico = setInterval(() => {
        indice = (indice + 1) % productos.length;
        actualizarDetalleProducto(productos[indice]);
    }, 5000); // 5 segundos
}

// Función para detener el cambio automático
function detenerCambioAutomatico() {
    if (intervaloCambioAutomatico) {
        clearInterval(intervaloCambioAutomatico);
    }
}


/**
 * E. Integrar el botón "Agregar al Carrito" (OnClick)
 */
function agregarAlCarrito() {
    const cantidadInput = document.getElementById('cantidad-input');
    const cantidad = parseInt(cantidadInput.value);
    
    // Validación de Stock Final antes de agregar
    if (cantidad < 1 || cantidad > productoActual.stock) {
        alert(`ERROR: La cantidad seleccionada (${cantidad}) no es válida. Debe ser entre 1 y ${productoActual.stock}.`);
        return;
    }
    
    const total = cantidad * productoActual.precio;
    
    // E. Mostrar una alerta con la estructura de mensaje solicitada
    const mensaje = `Se han agregado ${cantidad} unidades de ${productoActual.nombre} al carrito por un total de $${total.toFixed(2)}.`;
    alert(mensaje);
    
    // Se podría añadir lógica adicional aquí, como vaciar el input, etc.
}


// ****************************************
// 3.1. Estructura JavaScript: OnLoad() (Inicialización)
// ****************************************
document.addEventListener('DOMContentLoaded', () => {
    // 1. Renderizar la mini-galería al inicio
    renderizarMiniGaleria();
    
    // 2. Mostrar la información completa del primer producto en la lista
    if (productos.length > 0) {
        actualizarDetalleProducto(productos[0]);
    }
    
    // 3. Inicializar los Event Listeners de los botones de Cantidad
    document.getElementById('btn-sumar').addEventListener('click', () => manejarCantidad(1));
    document.getElementById('btn-restar').addEventListener('click', () => manejarCantidad(-1));
    
    // 4. Integrar el evento OnClick del botón "Agregar al Carrito"
    document.getElementById('btn-agregar-carrito').addEventListener('click', agregarAlCarrito);
    
    // 5. Iniciar la función automática de cambio de producto cada 5 segundos
    iniciarCambioAutomatico();
    
    // 6. Integrar Simulación de Stock Dinámico sobre el botón "Agregar al Carrito" (Tabla)
    const btnCarrito = document.getElementById('btn-agregar-carrito');
    btnCarrito.addEventListener('mouseover', () => mostrarStockTooltip(productoActual));
    btnCarrito.addEventListener('mouseout', ocultarStockTooltip);
});