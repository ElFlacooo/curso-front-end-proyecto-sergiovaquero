const contenedor = document.getElementById("contenedor-servicios");
const masInformacion = document.getElementById("mas-informacion");
const tituloMasInformacion = document.getElementById("titulo-mas-informacion");
const descripcionMasInformacion = document.getElementById("descripcion-mas-informacion");
const botonCerrarMasInformacion = document.getElementById("cerrar-mas-informacion");

let listaServicios = [];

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

contenedor.addEventListener("click", (e) => {
  if (e.target.classList.contains("boton-tarjeta")) {
    const idBuscado = Number(e.target.dataset.id);
    const servicioElegido = listaServicios.find(item => item.id === idBuscado);

    if (servicioElegido) {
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