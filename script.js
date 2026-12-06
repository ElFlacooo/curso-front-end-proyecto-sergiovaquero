const contenedor = document.getElementById("contenedor-servicios");
const masInformacion = document.getElementById("mas-informacion");
const tituloMasInformacion = document.getElementById("titulo-mas-informacion");
const descripcionMasInformacion = document.getElementById("descripcion-mas-informacion");
const botonCerrarMasInformacion = document.getElementById("cerrar-mas-informacion");
const botonConsultarServicio = document.getElementById("consultar-servicio");

let listaServicios = [];
let idServicioActual = null;

fetch("servicios.json")
  .then(response => response.json())
  .then(servicios => {
    listaServicios = servicios;

    contenedor.innerHTML = servicios.map(servicio => `
      <article class="${servicio.clase}">
        <h2>${servicio.servicio}</h2>
        <img src="${servicio.imagen}" alt="${servicio.servicio}">
        <p>${servicio.descripcionCorta}</p>
        <button class="boton-tarjeta" data-id="${servicio.id}">Más información</button>
      </article>
    `).join('');
  });

// Cuando el mouse entra a una tarjeta o a un botón
contenedor.addEventListener("mouseover", (e) => {
  const card = e.target.closest("article");
  if (card) {
    card.classList.add("card-activa");
  }

  if (e.target.classList.contains("boton-tarjeta")) {
    e.target.classList.add("boton-activo");
  }
});

// Cuando el mouse sale de la tarjeta o del botón
contenedor.addEventListener("mouseout", (e) => {
  const card = e.target.closest("article");
  // Verificamos que el mouse realmente haya salido de la card y no solo pasado a un hijo interno
  if (card && !card.contains(e.relatedTarget)) {
    card.classList.remove("card-activa");
  }

  if (e.target.classList.contains("boton-tarjeta")) {
    e.target.classList.remove("boton-activo");
  }
});

contenedor.addEventListener("click", (e) => {
  if (e.target.classList.contains("boton-tarjeta")) {
    const idBuscado = Number(e.target.dataset.id);
    const servicioElegido = listaServicios.find(item => item.id === idBuscado);

    if (servicioElegido) {
      idServicioActual = servicioElegido.id;
      tituloMasInformacion.textContent = servicioElegido.servicio;
      descripcionMasInformacion.textContent = servicioElegido.descripcionLarga;
      masInformacion.classList.remove("oculto");
    }
  }
});

botonCerrarMasInformacion.addEventListener("click", () => {
  masInformacion.classList.add("oculto");
});

masInformacion.addEventListener("click", (e) => {
  if (e.target === masInformacion) {
    masInformacion.classList.add("oculto");
  }
});

botonConsultarServicio.addEventListener("mouseover", () => {
  botonConsultarServicio.classList.add("boton-activo");
});

botonConsultarServicio.addEventListener("mouseout", () => {
  botonConsultarServicio.classList.remove("boton-activo");
});

botonConsultarServicio.addEventListener("click", () => {
  if (idServicioActual) {
    localStorage.setItem("servicioSeleccionado", idServicioActual);
    window.location.href = "../pages/contacto.html";
  }
});
