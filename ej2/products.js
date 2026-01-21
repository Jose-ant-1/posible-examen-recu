export const products = [
    { nombre: "Aloe 1", precio: 20.99, stock: 0, imagen: "./assets/img/aloevera835.jpg" },
    { nombre: "Aloe 2", precio: 15.00, stock: 13, imagen: "./assets/img/aloevera834.jpg" },
    { nombre: "Aloe 3", precio: 10.00, stock: 30, imagen: "./assets/img/aloevera829.jpg" },
    { nombre: "Aloe 4", precio: 18.50, stock: 3, imagen: "./assets/img/aloevera826.jpg" },
    { nombre: "Aloe 5", precio: 5.00, stock: 10, imagen: "./assets/img/aloevera825.jpg" },
    { nombre: "Aloe 6", precio: 10.50, stock: 3, imagen: "./assets/img/aloevera816.jpg" },
    { nombre: "Aloe 7", precio: 5.50, stock: 10, imagen: "./assets/img/aloevera807.jpg" }
]


/*
// Estado del carrito
let carrito = [];

// Elementos del DOM
const PRODUCT_CONTAINER = document.getElementById("product-container");
const CARRITO_BODY = document.getElementById("carritoBody");
const TOTAL_DIV = document.getElementById("totalDiv");

function renderizarProducto(product) {
    const estaDisponible = product.stock > 0;

    return `
    <div class="product-card" data-id="${product.id}">
      <h3>${product.nombre}</h3>
      <p class="precio">€ ${product.precio.toFixed(2)}</p>
      ${mostrarStockProducto(product.stock, estaDisponible)}
      ${renderizarControlesProducto(estaDisponible)}
    </div>
  `;
}

function mostrarStockProducto(stock, estaDisponible) {
    if (estaDisponible) {
        return `<p class="stock-info">Stock: ${stock}</p>`;
    }
    return `<p class="sin-stock">Sin stock</p>`;
}

function renderizarControlesProducto(estaDisponible) {
    if (!estaDisponible) {
        return '<button class="btnComprar" disabled>Sin stock</button>';
    }

    return `
    <input type="number" value="1" min="1" class="cantidad-input">
    <button class="btnComprar">Comprar</button>
  `;
}

function mostrarProductos() {
    PRODUCT_CONTAINER.innerHTML = '';
    products.forEach(product => {
        PRODUCT_CONTAINER.insertAdjacentHTML('beforeend', renderizarProducto(product));
    });
}

function renderizarFilaCarrito(item) {
    const subtotal = calcularSubtotal(item);

    return `
    <tr data-id="${item.id}">
      <td>${item.nombre}</td>
      <td>€ ${item.precio.toFixed(2)}</td>
      <td>${renderizarControlCantidad(item)}</td>
      <td data-subtotal>€ ${subtotal.toFixed(2)}</td>
      <td>${renderizarBotonEliminar(item.id)}</td>
    </tr>
  `;
}

function renderizarControlCantidad(item) {
    const deshabilitarAumentar = item.cantidad >= item.stock;
    const deshabilitarDisminuir = item.cantidad <= 1;

    return `
    <button class="btn-cantidad" data-action="decrease" data-id="${item.id}"
            ${deshabilitarDisminuir ? 'disabled' : ''}>-</button>
    <span class="fw-bold">${item.cantidad}</span>
    <button class="btn-cantidad" data-action="increase" data-id="${item.id}"
            ${deshabilitarAumentar ? 'disabled' : ''}>+</button>
  `;
}

function renderizarBotonEliminar(id) {
    return `<button class="btn-eliminar" data-id="${id}">Eliminar</button>`;
}

function renderizarMensajeVacio() {
    return '<tr><td colspan="5">El carrito está vacío.</td></tr>';
}

function actualizarVistaCarrito() {
    if (carrito.length === 0) {
        CARRITO_BODY.innerHTML = renderizarMensajeVacio();
    } else {
        CARRITO_BODY.innerHTML = '';
        carrito.forEach(item => {
            CARRITO_BODY.insertAdjacentHTML('beforeend', renderizarFilaCarrito(item));
        });
    }
    actualizarTotalGlobal();
}

function calcularSubtotal(item) {
    return item.precio * item.cantidad;
}

function calcularTotalGlobal() {
    return carrito.reduce((total, item) => total + calcularSubtotal(item), 0);
}

function actualizarTotalGlobal() {
    const total = calcularTotalGlobal();
    TOTAL_DIV.innerHTML = `
    <div class="total-container">
      <strong>Total: € ${total.toFixed(2)}</strong>
    </div>
  `;
}

function buscarItemEnCarrito(productId) {
    return carrito.findIndex(item => item.id === productId);
}

function crearNuevoItemCarrito(product, cantidad) {
    return {
        id: product.id,
        nombre: product.nombre,
        precio: product.precio,
        cantidad: cantidad,
        stock: product.stock
    };
}

function agregarACarrito(product, cantidad) {
    const itemIndex = buscarItemEnCarrito(product.id);

    if (itemIndex > -1) {
        actualizarCantidadExistente(itemIndex, cantidad, product.stock);
    } else {
        agregarNuevoItem(product, cantidad);
    }
}

function actualizarCantidadExistente(itemIndex, cantidadAdicional, stockMaximo) {
    carrito[itemIndex].cantidad += cantidadAdicional;

    if (carrito[itemIndex].cantidad > stockMaximo) {
        carrito[itemIndex].cantidad = stockMaximo;
    }

    actualizarVistaCarrito();
}

function agregarNuevoItem(product, cantidad) {
    const nuevoItem = crearNuevoItemCarrito(product, cantidad);
    carrito.push(nuevoItem);
    actualizarVistaCarrito();
}

function modificarCantidad(productId, accion) {
    const itemIndex = buscarItemEnCarrito(productId);
    if (itemIndex === -1) return;

    const item = carrito[itemIndex];

    if (accion === 'increase' && item.cantidad < item.stock) {
        item.cantidad++;
    } else if (accion === 'decrease' && item.cantidad > 1) {
        item.cantidad--;
    }

    actualizarFilaCarrito(productId);
}

function actualizarFilaCarrito(productId) {
    const item = carrito.find(item => item.id === productId);
    if (!item) return;

    const fila = obtenerFilaCarrito(productId);
    if (!fila) return;

    actualizarElementosFila(fila, item);
    actualizarTotalGlobal();
}

function obtenerFilaCarrito(productId) {
    return CARRITO_BODY.querySelector(`tr[data-id="${productId}"]`);
}

function actualizarElementosFila(fila, item) {
    const subtotal = calcularSubtotal(item);

    const cantidadSpan = fila.querySelector('.fw-bold');
    const totalCell = fila.querySelector('[data-subtotal]');
    const botonAumentar = fila.querySelector('[data-action="increase"]');
    const botonDisminuir = fila.querySelector('[data-action="decrease"]');

    cantidadSpan.textContent = item.cantidad;
    totalCell.textContent = `€ ${subtotal.toFixed(2)}`;
    botonAumentar.disabled = item.cantidad >= item.stock;
    botonDisminuir.disabled = item.cantidad <= 1;
}

function eliminarDelCarrito(productId) {
    carrito = carrito.filter(item => item.id !== productId);
    actualizarVistaCarrito();
}

function manejarClickComprar(event) {
    if (!event.target.classList.contains("btnComprar")) return;

    const card = event.target.closest('.product-card');
    const productId = parseInt(card.dataset.id);
    const input = card.querySelector('input[type="number"]');
    const cantidad = parseInt(input.value);

    const product = buscarProducto(productId);

    if (validarCompra(product, cantidad)) {
        agregarACarrito(product, cantidad);
        input.value = 1;
    }
}

function manejarClickCarrito(event) {
    const boton = event.target.closest('button');
    if (!boton) return;

    const productId = parseInt(boton.dataset.id);

    if (boton.classList.contains("btn-cantidad")) {
        const accion = boton.dataset.action;
        modificarCantidad(productId, accion);
    } else if (boton.classList.contains("btn-eliminar")) {
        eliminarDelCarrito(productId);
    }
}

function configurarEventos() {
    PRODUCT_CONTAINER.addEventListener("click", manejarClickComprar);
    CARRITO_BODY.addEventListener("click", manejarClickCarrito);
}

function buscarProducto(productId) {
    return products.find(p => p.id === productId);
}

function validarCompra(product, cantidad) {
    return product && cantidad > 0 && cantidad <= product.stock;
}

function validarProductos() {
    if (typeof products === 'undefined' || !Array.isArray(products)) {
        console.error("Error: El array 'products' no está definido o no es un array.");
        return false;
    }
    return true;
}

function normalizarProductos() {
    products.forEach((producto, index) => {
        producto.id = producto.id || (index + 1);
        producto.precio = parseFloat(producto.precio) || 0.00;
    });
}

function inicializarCarrito() {
    if (!validarProductos()) return;

    normalizarProductos();
    mostrarProductos();
    configurarEventos();
    actualizarVistaCarrito();
}

document.addEventListener("DOMContentLoaded", inicializarCarrito);

 */
