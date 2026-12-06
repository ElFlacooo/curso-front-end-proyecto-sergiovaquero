const selectServicios = document.getElementById("servicios");
const textareaMensaje = document.getElementById("mensaje");
const formulario = document.querySelector(".form");
const botonEnviar = document.querySelector(".contenedor-boton button");

function autocompletarMensaje() {
  const opcionElegida = selectServicios.options[selectServicios.selectedIndex];

  if (opcionElegida.value !== "" && opcionElegida.value !== "6") {
    textareaMensaje.value = `¡Hola! Me gustaría recibir más información y consultar presupuesto para el servicio de ${opcionElegida.text}.`;
  } else if (opcionElegida.value === "6") {
    textareaMensaje.value = "¡Hola! Me gustaría hacerles una consulta sobre: ";
  }
}

const servicioGuardado = localStorage.getItem("servicioSeleccionado");

if (servicioGuardado) {
  selectServicios.value = servicioGuardado;
  autocompletarMensaje();
  localStorage.removeItem("servicioSeleccionado");
}

selectServicios.addEventListener("change", () => {
  autocompletarMensaje();
  localStorage.setItem("borrador_mensaje", textareaMensaje.value);
});

const camposBorrador = ["nombre", "email", "telefono", "mensaje"];

camposBorrador.forEach(idCampo => {
  const input = document.getElementById(idCampo);
  const valorGuardado = localStorage.getItem(`borrador_${idCampo}`);

  if (valorGuardado && !input.value) {
    input.value = valorGuardado;
  }

  input.addEventListener("input", () => {
    localStorage.setItem(`borrador_${idCampo}`, input.value);
  });
});

formulario.addEventListener("submit", () => {
  camposBorrador.forEach(idCampo => localStorage.removeItem(`borrador_${idCampo}`));
});

botonEnviar.addEventListener("mouseover", () => {
  botonEnviar.classList.add("boton-activo");
});

botonEnviar.addEventListener("mouseout", () => {
  botonEnviar.classList.remove("boton-activo");
});