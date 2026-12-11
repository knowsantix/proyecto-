let preguntas = [];
let indiceActual = 0;
let puntos = 0;
let opcionSeleccionada = null;

// Algoritmo Fisher-Yates para mezclar
function mezclarArreglo(arreglo) {
  const copia = [...arreglo];
  for (let i = copia.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copia[i], copia[j]] = [copia[j], copia[i]];
  }
  return copia;
}

// Genera el examen general o filtrado por materia
function obtenerPreguntas() {
  const params = new URLSearchParams(window.location.search);
  const materiaFiltro = params.get("materia");

  if (materiaFiltro) {
    // Si hay una materia seleccionada en la URL, se filtran solo de esa área
    const filtradas = bancoCompleto.filter(p => p.materia === materiaFiltro);
    return mezclarArreglo(filtradas);
  } else {
    // Si entras a Simulacro General, saca preguntas aleatorias de todas las materias
    const materias = ["Lectura Crítica", "Matemáticas", "Ciencias Naturales", "Sociales y Ciudadanas", "Inglés"];
    let examen = [];
    materias.forEach(m => {
      const delArea = bancoCompleto.filter(p => p.materia === m);
      if (delArea.length > 0) {
        const mezcladas = mezclarArreglo(delArea);
        examen = examen.concat(mezcladas.slice(0, 5)); // 5 preguntas por área en general
      }
    });
    return mezclarArreglo(examen);
  }
}

document.addEventListener("DOMContentLoaded", () => {
  const quizBox = document.querySelector(".quiz-container");
  
  if (quizBox && typeof bancoCompleto !== "undefined") {
    preguntas = obtenerPreguntas();
    
    if (preguntas.length > 0) {
      cargarPregunta();
    } else {
      document.querySelector(".quiz-container h2").textContent = "No hay preguntas disponibles para esta materia.";
    }

    const btnSiguiente = document.querySelector(".quiz-footer button");
    if (btnSiguiente) {
      btnSiguiente.addEventListener("click", siguientePregunta);
    }
  }

  if (document.querySelector(".historial-list")) {
    cargarHistorialUI();
  }
});

function cargarPregunta() {
  opcionSeleccionada = null;
  const actual = preguntas[indiceActual];

  const tagMateria = document.querySelector(".tag-materia");
  const contador = document.querySelector(".contador");
  const tituloPregunta = document.querySelector(".quiz-container h2");
  const contenedorOpciones = document.querySelector(".opciones-grid");

  if (tagMateria) tagMateria.textContent = actual.materia;
  if (contador) contador.textContent = `Pregunta ${indiceActual + 1} de ${preguntas.length}`;
  if (tituloPregunta) tituloPregunta.textContent = actual.pregunta;

  if (contenedorOpciones) {
    contenedorOpciones.innerHTML = "";
    actual.opciones.forEach((opcion, index) => {
      const btn = document.createElement("button");
      btn.textContent = opcion;
      btn.classList.add("opcion-btn");
      btn.addEventListener("click", () => seleccionarOpcion(btn, index));
      contenedorOpciones.appendChild(btn);
    });
  }
}

function seleccionarOpcion(btn, index) {
  const botones = document.querySelectorAll(".opcion-btn");
  botones.forEach(b => b.classList.remove("seleccionado"));
  btn.classList.add("seleccionado");
  opcionSeleccionada = index;
}

function siguientePregunta() {
  if (opcionSeleccionada === null) {
    alert("Por favor selecciona una opción antes de continuar.");
    return;
  }

  if (opcionSeleccionada === preguntas[indiceActual].correcta) {
    puntos++;
  }

  indiceActual++;

  if (indiceActual < preguntas.length) {
    cargarPregunta();
  } else {
    mostrarResultados();
  }
}

function mostrarResultados() {
  const container = document.querySelector(".quiz-container");
  const puntajeIcfes = Math.round((puntos / preguntas.length) * 500);

  const historial = JSON.parse(localStorage.getItem("historial_icfes")) || [];
  const fecha = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  
  // Guardar nombre del examen (General o Materia específica)
  const params = new URLSearchParams(window.location.search);
  const materiaFiltro = params.get("materia") || "Simulacro General";

  historial.push({ fecha, materia: materiaFiltro, puntaje: puntajeIcfes });
  localStorage.setItem("historial_icfes", JSON.stringify(historial));

  container.innerHTML = `
    <div style="text-align: center; padding: 20px 0;">
      <h2 style="font-size: 28px; margin-bottom: 10px;">¡Prueba Finalizada!</h2>
      <p style="color: var(--text-muted); margin-bottom: 20px;">Resultado de ${materiaFiltro}</p>
      <div style="font-size: 64px; font-weight: 800; color: var(--accent-gold);">${puntajeIcfes}</div>
      <p style="color: var(--text-muted); font-size: 18px; margin-bottom: 24px;">/ 500 Puntos Globales</p>
      <p style="margin-bottom: 28px;">Acertaste ${puntos} de ${preguntas.length} preguntas evaluadas.</p>
      <a href="materias.html" class="btn-primary" style="display: inline-block; text-decoration: none;">Elegir otra materia</a>
    </div>
  `;
}

function cargarHistorialUI() {
  const lista = document.querySelector(".historial-list");
  const historial = JSON.parse(localStorage.getItem("historial_icfes")) || [];

  if (!lista) return;
  lista.innerHTML = "";

  if (historial.length === 0) {
    lista.innerHTML = '<li class="empty-msg" style="text-align: center; color: var(--text-muted); padding: 20px;">Aún no has completado ningún simulacro.</li>';
    return;
  }

  historial.forEach(item => {
    const li = document.createElement("li");
    li.classList.add("historial-item");
    li.innerHTML = `
      <span><strong>${item.materia || "Simulacro General"}</strong> - ${item.fecha}</span>
      <span style="color: var(--accent-gold); font-weight: 700;">${item.puntaje} / 500 pts</span>
    `;
    lista.appendChild(li);
  });
}