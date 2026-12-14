//========================= Nomhre: ODALYSS MAYTE GONZÁLEZ VIZGUERRA ===============================
//================== Asignatura: Programación y aqrquitectura de aplicaciones ======================

// Este archivo contiene el código de Javascript del proyecto Dermanova, que es un desarrollo web
// para una ventana de productos especializados para todo tipo dr piel 




// primero vamos a darel movimiento al carrusel

const carouselTrack = document.getElementById('carouselTrack');
const slides = document.querySelectorAll('.carousel-slide');
const prevButton = document.getElementById('carouselPrev');
const nextButton = document.getElementById('carouselNext');
const dotsContainer = document.getElementById('carouselDots');




let currentSlide = 0;
let autoPlay;


if (carouselTrack && dotsContainer && slides.length > 0) {
slides.forEach((slide, index) => {
    const dot = document.createElement("button");
    dot.classList.add("carousel-dot");


    if (index === 0) {
        dot.classList.add("active");
    }


    dot.addEventListener("click", () => {
        currentSlide = index;
        updateCarousel();
        restartAutoPlay();
    });


    dotsContainer.appendChild(dot);
});


const dots = document.querySelectorAll(".carousel-dot");


function updateCarousel() {
    carouselTrack.style.transform = `translateX(-${currentSlide * 100}%)`;


    dots.forEach((dot, index) => {
        dot.classList.toggle("active", index === currentSlide);
    });
}


function nextSlide() {
    currentSlide++;


    if (currentSlide >= slides.length) {
        currentSlide = 0;
    }


    updateCarousel();
}


function previousSlide() {
    currentSlide--;


    if (currentSlide < 0) {
        currentSlide = slides.length - 1;
    }


    updateCarousel();
}


nextButton?.addEventListener("click", () => {
    nextSlide();
    restartAutoPlay();
});


prevButton?.addEventListener("click", () => {
    previousSlide();
    restartAutoPlay();
});


function startAutoPlay() {
    autoPlay = setInterval(nextSlide, 4000);
}


function restartAutoPlay() {
    clearInterval(autoPlay);
    startAutoPlay();
    }


    startAutoPlay();
}

// clasificador de los productos

//por ejemplo

const PitStopStore = [
    {
      id: 1,
      nombre: "Gorra Red Bull Racing ",
      categoria: "gorras",
      image:"img/hero1.png",
      etiqueta: "Red Bull Racing",
      descripcion: "Gorra oficial del equipo Red Bull Racing.",
      precio: 1499
    },
    {
      id: 2,
      nombre: "Gorra Scuderia Ferrari",
      categoria: "gorras",
      image:"img/gorra2.png",
      etiqueta: "Scuderia Ferrari",
      descripcion: "Gorra oficial del equipo Scuderia Ferrari.",
      precio: 1349
    },
    {
      id: 3,
      nombre: "Gorra Mercedes AMG Petronas",
      categoria: "gorras",
      etiqueta: "Mercedes AMG Petronas",
      image:"img/gorra3.png",
      descripcion: "Gorra oficial del equipo Mercedes AMG Petronas.",
      precio: 1299
    },
    {
      id: 4,
      nombre: "Gorra McLaren F1 Team",
      categoria: "gorras",
      etiqueta: "McLaren F1 Team",
      image:"img/gorra4.png",
      descripcion: "Gorra oficial del equipo McLaren F1 Team.",
      precio: 1099
    },
    {
      id: 5,
      nombre: "Gorra Cadillac Racing",
      categoria: "gorras",
      etiqueta: "Cadillac Racing",
      image:"img/gorra5.png",
      descripcion: "Gorra oficial del equipo Cadillac Racing.",
      precio: 1499
    },
    {
      id: 6,
      nombre: "Gorra Williams Racing",
      categoria: "gorras",
      etiqueta: "Williams Racing",
      image:"img/gorra6.png",
      descripcion: "Gorra oficial del equipo Williams Racing.",
      precio: 1099
    },

    {
      id: 7,
      nombre: "Playera Red Bull Racing ",
      categoria: "playeras",
      image:"img/hero2.png",
      etiqueta: "Red Bull Racing",
      descripcion: "Playera oficial del equipo Red Bull Racing.",
      precio: 1499
    },
    {
      id: 8,
      nombre: "Playera Scuderia Ferrari",
      categoria: "playeras",
      image:"img/playera2.png",
      etiqueta: "Scuderia Ferrari",
      descripcion: "Playera oficial del equipo Scuderia Ferrari.",
      precio: 1349
    },
    {
      id: 9,
      nombre: "Playera Mercedes AMG Petronas",
      categoria: "playeras",
      etiqueta: "Mercedes AMG Petronas",
      image:"img/playera3.png",
      descripcion: "Playera oficial del equipo Mercedes AMG Petronas.",
      precio: 1299
    },
    {
      id: 10,
      nombre: "Playera McLaren F1 Team",
      categoria: "playeras",
      etiqueta: "McLaren F1 Team",
      image:"img/playera4.png",
      descripcion: "Playera oficial del equipo McLaren F1 Team.",
      precio: 1099
    },
    {
      id: 11,
      nombre: "Playera Cadillac Racing",
      categoria: "playeras",
      etiqueta: "Cadillac Racing",
      image:"img/playera5.png",
      descripcion: "Playera oficial del equipo Cadillac Racing.",
      precio: 1499
    },
    {
      id: 12,
      nombre: "Playera Williams Racing",
      categoria: "playeras",
      etiqueta: "Williams Racing",
      image:"img/playera6.png",
      descripcion: "Playera oficial del equipo Williams Racing.",
      precio: 1099
    },

    {
      id: 13,
      nombre: "Funko Pop Red Bull Racing ",
      categoria: "accesorios",
      image:"img/hero3.png",
      etiqueta: "Red Bull Racing",
      descripcion: "Funko Pop Max Verstappen - oficial del equipo Red Bull Racing.",
      precio: 319
    },
    {
      id: 14,
      nombre: "LEGO Scuderia Ferrari",
      categoria: "accesorios",
      image:"img/accesorio2.png",
      etiqueta: "Scuderia Ferrari",
      descripcion: "Casco de Lewis Hamilton oficial del equipo Scuderia Ferrari.",
      precio: 2099
    },
    {
      id: 15,
      nombre: "LEGO Auto deMercedes AMG Petronas",
      categoria: "accesorios",
      image:"img/accesorio3.png",
      etiqueta: "Mercedes AMG Petronas",
      descripcion: "Auto de carreras oficial del equipo Mercedes AMG Petronas.",
      precio: 679
    },
    {
      id: 16,
      nombre: "Funko Pop McLaren F1 Team",
      categoria: "accesorios",
      image:"img/accesorio4.png",
      etiqueta: "McLaren F1 Team",
      descripcion: "Funko Pop Oscar Piastri - oficial del equipo McLaren F1 Team.",
      precio: 399
    },
    {
      id: 17,
      nombre: "LEGO Auto Cadillac Racing",
      categoria: "accesorios",
      image:"img/accesorio 5.png",
      etiqueta: "Cadillac Racing",
      descripcion: "LEGO Auto de carreras oficial del equipo Cadillac Racing.",
      precio: 679
    },
    {
      id: 18,
      nombre: "LEGO Auto Williams Racing",
      categoria: "accesorios",
      image:"img/accesorio6.png",
      etiqueta: "Williams Racing",
      descripcion: "LEGO Auto de carreras oficial del equipo Williams Racing.",
      precio: 679
    },

  ]

// Filtro de productos
const gridProductos = document.getElementById("latona-grid");
const botonesCategoria = document.querySelectorAll(".category-pill");


const cartTrigger = document.getElementById("cart-trigger");
const cartDrawer = document.getElementById("cart-drawer");
const cartBackdrop = document.getElementById("cart-backdrop");
const cartClose = document.getElementById("cart-close");
const cartItemsContainer = document.getElementById("cart-items");
const cartCount = document.getElementById("cart-count");
const cartTotal = document.getElementById("cart-total");
const cartClear = document.getElementById("cart-clear");
const cartCheckout = document.getElementById("cart-checkout");


function cargarCarrito() {
  try {
    const guardado = JSON.parse(localStorage.getItem("pitStopStoreCarrito"));
    if (!Array.isArray(guardado)) return [];

    return guardado.reduce((validos, item) => {
      const producto = PitStopStore.find((catalogo) => catalogo.id === item.id);
      const cantidad = Number.parseInt(item.cantidad, 10);

      if (producto && Number.isInteger(cantidad) && cantidad > 0) {
        validos.push({
          ...producto,
          cantidad
        });
      }

      return validos;
    }, []);
  } catch (error) {
    return [];
  }
}


let carrito = cargarCarrito();
let categoriaActual = "todos";


// 1. Renderizar productos según la categoría seleccionada
function renderizarProductos(categoria) {
  if (!gridProductos) return;


  const productosFiltrados =
    categoria === "todos"
      ? PitStopStore
      : PitStopStore.filter((item) => item.categoria === categoria);


  if (productosFiltrados.length === 0) {
    gridProductos.innerHTML = `<p class="cart-empty">No hay productos disponibles en esta categoría.</p>`;
    return;
  }


  gridProductos.innerHTML = productosFiltrados
    .map((producto) => {
      // Usa la imagen personalizada de tu carpeta o una por defecto si aún no la asignas
      const rutaImagen = producto.image || "img/logo.png";


      return `
        <article class="product-card">
          <div class="product-card__img-wrap">
            <img
              class="product-card__img"
              src="${rutaImagen}"
              alt="${producto.nombre}"
              loading="lazy"
            />
            <span class="product-card__badge">${producto.etiqueta}</span>
          </div>
          <div class="product-card__body">
            <h3 class="product-card__title">${producto.nombre}</h3>
            <p class="product-card__desc">${producto.descripcion}</p>
            <div class="product-card__footer">
              <span class="product-card__price">$${producto.precio} MXN</span>
              <button
                class="btn-add-cart"
                type="button"
                onclick="agregarAlCarrito(${producto.id})"
              >
                <i class="fa-solid fa-plus" aria-hidden="true"></i> Agregar
              </button>
            </div>
          </div>
        </article>
      `;
    })
    .join("");
}


// 2. Eventos para los botones de categorías
botonesCategoria.forEach((boton) => {
  boton.addEventListener("click", () => {
    botonesCategoria.forEach((btn) => {
      btn.classList.remove("is-active");
      btn.setAttribute("aria-selected", "false");
    });


    boton.classList.add("is-active");
    boton.setAttribute("aria-selected", "true");


    categoriaActual = boton.dataset.category;
    renderizarProductos(categoriaActual);
  });
});


// 3. Funciones del carrito de compras
function abrirCarrito() {
  if (!cartDrawer || !cartBackdrop) return;
  cartDrawer.classList.add("is-open");
  cartDrawer.setAttribute("aria-hidden", "false");
  cartBackdrop.hidden = false;
  document.body.classList.add("cart-open");
}


function cerrarCarrito() {
  if (!cartDrawer || !cartBackdrop) return;
  cartDrawer.classList.remove("is-open");
  cartDrawer.setAttribute("aria-hidden", "true");
  cartBackdrop.hidden = true;
  document.body.classList.remove("cart-open");
}


function agregarAlCarrito(idProducto) {
  const producto = PitStopStore.find((item) => item.id === idProducto);
  if (!producto) return;


  const existente = carrito.find((item) => item.id === idProducto);
  if (existente) {
    existente.cantidad += 1;
  } else {
    carrito.push({
      ...producto,
      image: producto.image || "img/logo.png",
      cantidad: 1
    });
  }


  actualizarCarritoUI();
  abrirCarrito();
}


function cambiarCantidad(idProducto, delta) {
  const item = carrito.find((prod) => prod.id === idProducto);
  if (!item) return;


  item.cantidad += delta;
  if (item.cantidad <= 0) {
    eliminarDelCarrito(idProducto);
    return;
  }


  actualizarCarritoUI();
}


function eliminarDelCarrito(idProducto) {
  carrito = carrito.filter((item) => item.id !== idProducto);
  actualizarCarritoUI();
}


function actualizarCarritoUI() {
  if (!cartCount || !cartTotal || !cartItemsContainer) return;

  const totalUnidades = carrito.reduce((acc, item) => acc + item.cantidad, 0);
  const totalPrecio = carrito.reduce(
    (acc, item) => acc + item.precio * item.cantidad,
    0
  );


  cartCount.textContent = totalUnidades;
  cartTotal.textContent = `$${totalPrecio} MXN`;
  localStorage.setItem("pitStopStoreCarrito", JSON.stringify(carrito));


  if (carrito.length === 0) {
    cartItemsContainer.innerHTML = `<p class="cart-empty">Tu carrito está vacío. Agrega productos desde el menú.</p>`;
    return;
  }


  cartItemsContainer.innerHTML = carrito
    .map(
      (item) => `
      <div class="cart-item">
        <img
          class="cart-item__thumb"
          src="${item.image}"
          alt="${item.nombre}"
        />
        <div class="cart-item__info">
          <h4>${item.nombre}</h4>
          <p>$${item.precio} MXN c/u &middot; Subtotal: $${item.precio * item.cantidad} MXN</p>
        </div>
        <div class="cart-item__controls">
          <button
            class="qty-btn"
            type="button"
            aria-label="Disminuir cantidad"
            onclick="cambiarCantidad(${item.id}, -1)"
          >-</button>
          <span>${item.cantidad}</span>
          <button
            class="qty-btn"
            type="button"
            aria-label="Aumentar cantidad"
            onclick="cambiarCantidad(${item.id}, 1)"
          >+</button>
          <button
            class="cart-remove-btn"
            type="button"
            aria-label="Eliminar producto"
            onclick="eliminarDelCarrito(${item.id})"
          >
            <i class="fa-solid fa-trash" aria-hidden="true"></i>
          </button>
        </div>
      </div>
    `
    )
    .join("");
}


// 4. Eventos de apertura, cierre, vaciado y compra
if (cartTrigger) cartTrigger.addEventListener("click", abrirCarrito);
if (cartClose) cartClose.addEventListener("click", cerrarCarrito);
if (cartBackdrop) cartBackdrop.addEventListener("click", cerrarCarrito);


if (cartClear) {
  cartClear.addEventListener("click", () => {
    carrito = [];
    actualizarCarritoUI();
  });
}


if (cartCheckout) {
  cartCheckout.addEventListener("click", () => {
    if (carrito.length === 0) {
      alert("Tu carrito está vacío. Agrega al menos un producto.");
      return;
    }

    const totalCompra = carrito.reduce(
      (acc, item) => acc + item.precio * item.cantidad,
      0
    );
    const compra = {
      id: Date.now(),
      fecha: new Date().toISOString(),
      productos: carrito.map((item) => ({
        id: item.id,
        nombre: item.nombre,
        precio: item.precio,
        cantidad: item.cantidad,
        subtotal: item.precio * item.cantidad
      })),
      total: totalCompra
    };

    let compras = [];
    try {
      compras = JSON.parse(localStorage.getItem("pitStopStoreCompras")) || [];
      if (!Array.isArray(compras)) compras = [];
    } catch (error) {
      compras = [];
    }
    compras.push(compra);
    localStorage.setItem("pitStopStoreCompras", JSON.stringify(compras));

    alert(`¡Gracias por tu pedido en Pit Stop Store! Compra registrada por $${totalCompra} MXN.`);
    carrito = [];
    actualizarCarritoUI();
    cerrarCarrito();
  });
}


// Inicializar catálogo al cargar la página
renderizarProductos(categoriaActual);
actualizarCarritoUI();


const menuToggle = document.querySelector(".menu-toggle");
const mobileNav = document.getElementById("menu-principal");

if (menuToggle && mobileNav) {
  menuToggle.addEventListener("click", () => {
    const estaAbierto = menuToggle.classList.toggle("is-open");
    menuToggle.setAttribute("aria-expanded", String(estaAbierto));
    mobileNav.hidden = !estaAbierto;
  });

  mobileNav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      menuToggle.classList.remove("is-open");
      menuToggle.setAttribute("aria-expanded", "false");
      mobileNav.hidden = true;
    });
  });
}


const anio = document.getElementById("anio");
if (anio) anio.textContent = new Date().getFullYear();


document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && cartDrawer?.classList.contains("is-open")) {
    cerrarCarrito();
  }
});


