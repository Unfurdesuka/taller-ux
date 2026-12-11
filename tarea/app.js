const formulario = document.getElementById("formulario-nota");
const inputTitulo = document.getElementById("titulo");
const inputContenido = document.getElementById("contenido");
const btnGuardar = document.getElementById("btn-guardar");
const btnVaciar = document.getElementById("btn-vaciar");
const mensaje = document.getElementById("mensaje");
const listaNotas = document.getElementById("lista-notas");
const contador = document.getElementById("contador");
const barraDeshacer = document.getElementById("barra-deshacer");
const btnDeshacer = document.getElementById("btn-deshacer");

let notas = JSON.parse(localStorage.getItem("notas_ux")) || [];
let ultimaNotaEliminada = null;
let indiceEliminado = null;

function mostrarMensaje(texto, tipo) {
  mensaje.textContent = texto;
  mensaje.className = "mensaje " + tipo;
}

// Prevención de errores: habilita Guardar solo si ambos campos tienen texto real
function validarCamposEnTiempoReal() {
  const tituloValido = inputTitulo.value.trim().length > 0;
  const contenidoValido = inputContenido.value.trim().length > 0;
  btnGuardar.disabled = !(tituloValido && contenidoValido);
}

function guardarEnStorage() {
  localStorage.setItem("notas_ux", JSON.stringify(notas));
}

function renderizarNotas() {
  listaNotas.innerHTML = "";
  contador.textContent = notas.length === 1 ? "1 nota" : `${notas.length} notas`;
  btnVaciar.disabled = notas.length === 0;

  if (notas.length === 0) {
    const liVacio = document.createElement("li");
    liVacio.className = "vacio";
    liVacio.textContent = "Aún no tienes notas guardadas. Agrega la primera arriba.";
    listaNotas.appendChild(liVacio);
    return;
  }

  notas.forEach((nota, index) => {
    const li = document.createElement("li");
    li.className = "item-nota";

    const divTexto = document.createElement("div");
    divTexto.className = "nota-texto";

    const h3 = document.createElement("h3");
    h3.textContent = nota.titulo;

    const p = document.createElement("p");
    p.textContent = nota.contenido;

    divTexto.append(h3, p);

    const btnEliminar = document.createElement("button");
    btnEliminar.type = "button";
    btnEliminar.className = "boton-eliminar";
    btnEliminar.textContent = "Eliminar";
    btnEliminar.setAttribute("aria-label", `Eliminar nota ${nota.titulo}`);

    btnEliminar.addEventListener("click", () => eliminarNota(index));

    li.append(divTexto, btnEliminar);
    listaNotas.appendChild(li);
  });
}

function eliminarNota(index) {
  const notaObjetivo = notas[index];
  if (!confirm(`¿Seguro que deseas eliminar la nota "${notaObjetivo.titulo}"?`)) {
    return;
  }

  ultimaNotaEliminada = notaObjetivo;
  indiceEliminado = index;

  notas.splice(index, 1);
  guardarEnStorage();
  renderizarNotas();

  barraDeshacer.hidden = false;
  mostrarMensaje("Nota eliminada.", "info");
}

btnDeshacer.addEventListener("click", () => {
  if (!ultimaNotaEliminada) return;

  notas.splice(indiceEliminado, 0, ultimaNotaEliminada);
  ultimaNotaEliminada = null;
  indiceEliminado = null;

  guardarEnStorage();
  renderizarNotas();
  barraDeshacer.hidden = true;
  mostrarMensaje("Nota restaurada correctamente.", "exito");
});

inputTitulo.addEventListener("input", validarCamposEnTiempoReal);
inputContenido.addEventListener("input", validarCamposEnTiempoReal);

formulario.addEventListener("submit", (evento) => {
  evento.preventDefault();

  const titulo = inputTitulo.value.trim();
  const contenido = inputContenido.value.trim();

  if (!titulo || !contenido) {
    mostrarMensaje("Completa el título y el detalle antes de guardar.", "error");
    return;
  }

  notas.unshift({ titulo, contenido });
  guardarEnStorage();
  renderizarNotas();

  formulario.reset();
  validarCamposEnTiempoReal();
  barraDeshacer.hidden = true;
  mostrarMensaje("Nota agregada.", "exito");
  inputTitulo.focus();
});

btnVaciar.addEventListener("click", () => {
  if (notas.length === 0) return;

  if (!confirm("¿Seguro que quieres borrar todas tus notas? Esta acción no se puede deshacer.")) {
    return;
  }

  notas = [];
  ultimaNotaEliminada = null;
  barraDeshacer.hidden = true;
  guardarEnStorage();
  renderizarNotas();
  mostrarMensaje("Todas las notas fueron eliminadas.", "info");
});

// Inicializar vista
renderizarNotas();
validarCamposEnTiempoReal();