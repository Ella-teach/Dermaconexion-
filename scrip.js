const carrito = document.querySelector("#carrito tbody");
const vaciarCarritoBtn = document.querySelector("#vaciar-carrito");
const listaProductos = document.querySelectorAll(".product");

let productosCarrito = [];

cargarEventListeners();

function cargarEventListeners() {
    listaProductos.forEach(lista => {
        lista.addEventListener("click", agregarProducto);
    });

    vaciarCarritoBtn.addEventListener("click", () => {
        productosCarrito = [];
        limpiarHTML();
    });
}

function agregarProducto(e) {
    e.preventDefault();

    if (e.target.classList.contains("agregar-carrito")) {
        const productoSeleccionado = e.target.parentElement.parentElement;
        leerDatosProducto(productoSeleccionado, e.target.dataset.id);
    }
}

function leerDatosProducto(producto, id) {
    const infoProducto = {
        imagen: producto.querySelector("img").src,
        nombre: producto.querySelector("h3").textContent,
        precio: producto.querySelector(".precio")?.textContent || "$0",
        id,
        cantidad: 1,
    };

    const existe = productosCarrito.some(prod => prod.id === id);
    if (existe) {
        productosCarrito = productosCarrito.map(prod => {
            if (prod.id === id) {
                prod.cantidad++;
                return prod;
            } else {
                return prod;
            }
        });
    } else {
        productosCarrito.push(infoProducto);
    }

    actualizarCarrito();
}

function actualizarCarrito() {
    limpiarHTML();

    productosCarrito.forEach(producto => {
        const row = document.createElement("tr");
        row.innerHTML = `
            <td><img src="${producto.imagen}" width="50"></td>
            <td>${producto.nombre}</td>
            <td>${producto.precio}</td>
            <td>${producto.cantidad}</td>
        `;

        carrito.appendChild(row);
    });
}

function limpiarHTML() {
    while (carrito.firstChild) {
        carrito.removeChild(carrito.firstChild);
    }
}
