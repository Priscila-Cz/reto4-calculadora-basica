// ==========================================
// 1. INICIALIZACIÓN Y ESTADO INTERNO
// ==========================================

// Referencia al elemento que muestra los números y resultados
const pantalla = document.getElementById("pantalla");

// Inicializa la pantalla con 0
pantalla.textContent = "0";

// Estado interno de la calculadora
let numeroAnterior = null;
let operacion = null;
let nuevoNumero = false;

// ==========================================
// 2. EVENTOS DE LOS BOTONES
// ==========================================

//Referencia al botón de limpiar
const botonLimpiar = document.getElementById("limpiar");

//Reinicializa la pantalla al hacer clic en el botón de limpiar
botonLimpiar.addEventListener("click", function () {
  pantalla.textContent = "0";
  numeroAnterior = null;
  operacion = null;
  nuevoNumero = false;

  limpiarSeleccion();
  ajustarPantalla();
});

// Selecciona todos los botones numéricos
const botonesNumericos = document.querySelectorAll("[data-valor]");

// Asigna un evento de clic a cada botón numérico
botonesNumericos.forEach(function (boton) {
  boton.addEventListener("click", function () {
    // Evita ceros innecesarios al inicio del número
    if (pantalla.textContent === "0" || nuevoNumero) {
      pantalla.textContent = boton.dataset.valor;
      nuevoNumero = false;
    } else {
      //Limita la longitud de entrada
      if (pantalla.textContent.length >= 12) {
        return;
      }
      pantalla.textContent += boton.dataset.valor;
    }
    ajustarPantalla();
  });
});

// Referencia al botón de punto decimal
const botonPunto = document.getElementById("punto");
botonPunto.addEventListener("click", function () {
  // Inicia un nuevo número decimal después de seleccionar un operador
  if (nuevoNumero) {
    pantalla.textContent = "0";
    nuevoNumero = false;
  }
  if (pantalla.textContent.includes(".") || pantalla.textContent.length >= 12) {
    return;
  }
  pantalla.textContent += ".";
  ajustarPantalla();
});

// Selecciona los botones de operaciones aritméticas
const botonesOperaciones = document.querySelectorAll("[data-operacion]");

// Almacena el número y la operación seleccionada
// Gestiona la selección de operaciones consecutivas
botonesOperaciones.forEach(function (boton) {
  boton.addEventListener("click", function () {
    // Impide operar sobre un mensaje de error
    if (pantalla.textContent === "Error") {
      return;
    }

    // Resuelve la operación pendiente, si está completa
    if (operacion !== null && !nuevoNumero) {
      let numeroActual = Number(pantalla.textContent);

      let resultado = calcular(numeroAnterior, numeroActual, operacion);

      if (!Number.isFinite(resultado)) {
        mostrarError();
        return;
      }

      pantalla.textContent = Number(resultado.toFixed(10));
      ajustarPantalla();
    }

    // Guarda el número y el nuevo operador
    numeroAnterior = Number(pantalla.textContent);
    operacion = boton.dataset.operacion;
    nuevoNumero = true;

    // Resalta únicamente el operador seleccionado
    limpiarSeleccion();
    boton.classList.add("seleccionado");
  });
});

// Referencia al botón de resultado
const botonIgual = document.getElementById("igual");

botonIgual.addEventListener("click", function () {
  // Evita calcular si la operación está incompleta
  if (operacion === null || nuevoNumero) {
    return;
  }

  // Convierte el segundo número de texto a número
  let numeroActual = Number(pantalla.textContent);

  let resultado = calcular(numeroAnterior, numeroActual, operacion);

  // Comprueba que el resultado sea válido
  if (!Number.isFinite(resultado)) {
    mostrarError();
    return;
  }

  // Muestra el resultado y reinicia la memoria
  pantalla.textContent = Number(resultado.toFixed(10));
  numeroAnterior = null;
  operacion = null;
  nuevoNumero = true;

  // Elimina la selección al finalizar la operación
  limpiarSeleccion();

  ajustarPantalla();
});

// ==========================================
// 3. FUNCIONES REUTILIZABLES
// ==========================================

// Ajusta el tamaño del texto según la longitud del número
function ajustarPantalla() {
  if (pantalla.textContent.length > 10) {
    pantalla.style.fontSize = "22px";
  } else {
    pantalla.style.fontSize = "40px";
  }
}

//Ejecuta una operación con dos números
function calcular(a, b, operador) {
  switch (operador) {
    case "+":
      return a + b;
    case "-":
      return a - b;
    case "*":
      return a * b;
    case "/":
      if (b === 0) {
        return NaN; // Evita la división por cero
      }
      return a / b;
    default:
      return NaN; // Operador no válido
  }
}

// Muestra un mensaje de error y reinicia la operación
function mostrarError() {
  pantalla.textContent = "Error";
  numeroAnterior = null;
  operacion = null;
  nuevoNumero = true;

  limpiarSeleccion();
  ajustarPantalla();
}

// Elimina el indicador visual de todos los operadores
function limpiarSeleccion() {
  botonesOperaciones.forEach(function (boton) {
    boton.classList.remove("seleccionado");
  });
}
