let carrito = [];

import {products} from "./products.js";


function mostrarStockProducto(stock, estaDisponible) {
    if (estaDisponible) {
        return stock
    }
    return `no hay stock`;
}

function renderizarControlesProducto(estaDisponible) {
    if (estaDisponible) {
        return `
        <input type="number" value="1" min="1" class="cantidad-producto">
        <button class="btnComprar">Comprar</button>
        `
    }
    return `no disponible`;
}

function mostrarProductos(products) {
    return products.map((producto, index) => {
        let hayStock = producto.stock > 0;
        return `
    <div class="product-card" data-id="${index}">
      <h3>${producto.nombre}</h3>
      <p class="precio">€ ${producto.precio.toFixed(2)}</p>
      <p>${mostrarStockProducto(producto.stock, hayStock)}</p>
      ${renderizarControlesProducto(hayStock)}
    </div>

`
    }).join("");
}

document.addEventListener("DOMContentLoaded", () => {
    let productos = document.querySelector("#productos");
    productos.innerHTML = mostrarProductos(products);
    productos.addEventListener("click", e => {
        if (e.target.classList.contains("btnComprar")) {
            let tarjeta = e.target.closest(".product-card");
            let index = tarjeta.dataset.id;

            const producto = products[index];

            const cantidad = parseInt(tarjeta.querySelector(".cantidad-producto").value);

            const productoParaCarrito =  {
                nombre: producto.nombre,
                precio: producto.precio,
                cantidad: cantidad,
                total: (producto.precio * cantidad)
            }
            carrito.push(productoParaCarrito);
            console.log("añadido: ", productoParaCarrito)
        }
    });

})

