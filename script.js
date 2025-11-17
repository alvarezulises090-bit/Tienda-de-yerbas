
let carrito = JSON.parse(localStorage.getItem("carrito")) || [];

// Actualizar contador al cargar
actualizarContador();

// Obtener todos los botones "Agregar al carrito"
const botonesAgregar = document.querySelectorAll(".btn-agregar");

// Asignar eventos a cada botón
botonesAgregar.forEach(btn => {
  btn.addEventListener("click", (e) => {
    const card = e.target.closest(".card");

    const producto = {
      nombre: card.querySelector(".card-title").textContent.trim(),
      precio: Number(card.querySelector(".price-product").textContent.replace("$", "").replace(".", "")),
      imagen: card.querySelector("img").src,
      cantidad: 1
    };

    agregarAlCarrito(producto);
  });
});

// -------------------------
// Funciones del carrito
// -------------------------

function agregarAlCarrito(producto) {
  const existe = carrito.find(item => item.nombre === producto.nombre);

  if (existe) {
    existe.cantidad++;
  } else {
    carrito.push(producto);
  }

  localStorage.setItem("carrito", JSON.stringify(carrito));
  actualizarContador();
}

function actualizarContador() {
  const contador = document.getElementById("carrito-contador");
  const total = carrito.reduce((acc, item) => acc + item.cantidad, 0);

  if (total > 0) {
    contador.classList.remove("d-none");
    contador.textContent = total;
  } else {
    contador.classList.add("d-none");
  }
}
// =========================
// LÓGICA DE VISUALIZACIÓN Y EDICIÓN DEL CARRITO
// =========================

// Leer el carrito de LocalStorage al cargar la página
let CARRITO = JSON.parse(localStorage.getItem("carrito")) || [];
const listaCarrito = document.getElementById("lista-carrito");
const carritoVacio = document.getElementById("carrito-vacio");
const totalCarrito = document.getElementById("total-carrito");

// Mostrar productos en la tabla
function renderizarCarrito() {
  listaCarrito.innerHTML = "";
  let total = 0;
  if (carrito.length === 0) {
    carritoVacio.style.display = "block";
    totalCarrito.textContent = "Total: $0";
  } else {
    carritoVacio.style.display = "none";
    carrito.forEach((prod, idx) => {
      const subtotal = prod.precio * prod.cantidad;
      total += subtotal;
      const row = document.createElement("tr");
      row.innerHTML = `
                <td><img src="${prod.imagen}" alt="${prod.nombre}" width="50"></td>
                <td>${prod.nombre}</td>
                <td>$${prod.precio.toLocaleString()}</td>
                <td class="text-center">
                    <button class="btn btn-sm btn-outline-secondary btn-restar" data-index="${idx}">-</button>
                    ${prod.cantidad}
                    <button class="btn btn-sm btn-outline-secondary btn-sumar" data-index="${idx}">+</button>
                </td>
                <td>$${subtotal.toLocaleString()}</td>
                <td><button class="btn btn-danger btn-eliminar" data-index="${idx}"><i class="fa fa-trash"></i></button></td>
            `;
      listaCarrito.appendChild(row);
    });
    totalCarrito.textContent = `Total: $${total.toLocaleString()}`;
  }
  actualizarContador();
}

// Eliminar producto individual y sumar/restar cantidades
listaCarrito.addEventListener("click", function (e) {
  if (e.target.closest(".btn-eliminar")) {
    const idx = e.target.closest(".btn-eliminar").dataset.index;
    carrito.splice(idx, 1);
    localStorage.setItem("carrito", JSON.stringify(carrito));
    renderizarCarrito();
  }
  if (e.target.closest(".btn-sumar")) {
    const idx = e.target.closest(".btn-sumar").dataset.index;
    carrito[idx].cantidad++;
    localStorage.setItem("carrito", JSON.stringify(carrito));
    renderizarCarrito();
  }
  if (e.target.closest(".btn-restar")) {
    const idx = e.target.closest(".btn-restar").dataset.index;
    if (carrito[idx].cantidad > 1) {
      carrito[idx].cantidad--;
    } else {
      carrito.splice(idx, 1);
    }
    localStorage.setItem("carrito", JSON.stringify(carrito));
    renderizarCarrito();
  }
});

// Vaciar carrito
document.getElementById("btn-vaciar-carrito").addEventListener("click", function () {
  carrito = [];
  localStorage.setItem("carrito", JSON.stringify(carrito));
  renderizarCarrito();
});

// Actualizar el contador del carrito (puede estar presente en la página)
function actualizarContador() {
  const contador = document.getElementById("carrito-contador");
  if (!contador) return;
  const total = carrito.reduce((acc, item) => acc + item.cantidad, 0);
  if (total > 0) {
    contador.classList.remove("d-none");
    contador.textContent = total;
  } else {
    contador.classList.add("d-none");
    contador.textContent = 0;
  }
}

// Mostrar productos al cargar la página
renderizarCarrito();
