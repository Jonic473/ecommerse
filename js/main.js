// Lista de productos
const zapatos = [
  { id: 1, nombre: "Zapatillas Urbanas", precio: 25000 },
  { id: 2, nombre: "Botines de Cuero", precio: 38000 },
  { id: 3, nombre: "Sandalias Verano", precio: 15000 },
  { id: 4, nombre: "Zapatos Elegantes", precio: 42000 }
];

let total = 0;

// Mostrar productos en el DOM
function mostrarProductos() {
  const contenedor = document.getElementById("productos");
  if (!contenedor) return; // si no está en esta página, no hace nada
  zapatos.forEach(zapato => {
    const col = document.createElement("div");
    col.className = "col-md-3 mb-4";
    col.innerHTML = `
      <div class="card shadow-sm">
        <div class="card-body text-center">
          <h5 class="card-title">${zapato.nombre}</h5>
          <p class="card-text">$${zapato.precio}</p>
          <button class="btn btn-primary" onclick="agregarAlCarrito(${zapato.precio})">Agregar al carrito</button>
        </div>
      </div>
    `;
    contenedor.appendChild(col);
  });
}

// Función agregar al carrito
function agregarAlCarrito(precio) {
  total += precio;
  document.getElementById("total").textContent = "$" + total;
}

// Evento de compra
const botonComprar = document.getElementById("comprar");
if (botonComprar) {
  botonComprar.addEventListener("click", function() {
    if (total === 0) {
      alert("No agregaste nada al carrito.");
    } else {
      alert("Gracias por tu compra tu total es de $" + total);
      total = 0;
      document.getElementById("total").textContent = "$0";
    }
  });
}

// Mostrar productos si es la página principal
mostrarProductos();