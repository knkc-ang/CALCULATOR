
const add = function(a, b){
    return a + b;
};
const subtract = function(a, b){
    return a - b;
};
const multiply = function(a, b){
    return a * b;
};
const divide = function(a, b){
    if(b === 0){
        return "No se puede dividir entre cero"
    }
    return a / b;
};
const operate = function(operator, a, b) {

  let result;

  if (operator === "+") {
    result = add(a, b);
  }
  else if (operator === "-") {
    result = subtract(a, b);
  }
  else if (operator === "*") {
    result = multiply(a, b);
  }
  else if (operator === "/") {
    result = divide(a, b);
  }

  if (typeof result !== "number" || !Number.isFinite(result)) {
    return result;
  }

  return Number(result.toFixed(5));
};
const display = document.querySelector(".display");

const numberButtons = document.querySelectorAll(".number");
const operatorButtons = document.querySelectorAll(".operator");

const clearButton = document.querySelector(".clear");
const equalsButton = document.querySelector(".equals");
//nueva linea jeje
const decimalButton = document.querySelector(".decimal");
//boton borrar un digito
const backspaceButton = document.querySelector(".backspace");
//eventos de escucha de clciks de botones numericos
let firstOperand = null;
let currentOperator = null;
let shouldResetDisplay = false;
//variables de estado pero espera
numberButtons.forEach(function(button){
    button.addEventListener("click", function(){

        const numeroActual = display.textContent;
const numeroPulsado = button.dataset.number;

if (shouldResetDisplay || numeroActual === "0") {
      display.textContent = numeroPulsado;
      shouldResetDisplay = false;
    } else {
      display.textContent += numeroPulsado;
}
        
    });
});
operatorButtons.forEach(function(button) {

  button.addEventListener("click", function() {

    if (firstOperand === null) {

      firstOperand = Number(display.textContent);

    } else if (currentOperator !== null && !shouldResetDisplay) {

      const secondOperand = Number(display.textContent);

      const result = operate(currentOperator, firstOperand, secondOperand);

      display.textContent = result;

      if (typeof result !== "number" || !Number.isFinite(result)) {
        firstOperand = null;
        currentOperator = null;
        shouldResetDisplay = true;
        return;
      }

      firstOperand = result;
    }

    currentOperator = button.dataset.operator;

    shouldResetDisplay = true;
  });                         //hasta aquiu

});//digoaquiuuu
equalsButton.addEventListener("click", function() {

  if (firstOperand === null || currentOperator === null || shouldResetDisplay) {
  return;
}

  const secondOperand = Number(display.textContent);

  const result = operate(currentOperator, firstOperand, secondOperand);

  display.textContent = result;

  firstOperand = null;
  currentOperator = null;
  shouldResetDisplay = true;

});
//botòn AC
clearButton.addEventListener("click", function() {

  display.textContent = "0";

  firstOperand = null;
  currentOperator = null;
  shouldResetDisplay = false;

});
decimalButton.addEventListener("click", function() {

  if (shouldResetDisplay) {
    display.textContent = "0.";
    shouldResetDisplay = false;
    return;
  }

  if (!display.textContent.includes(".")) {
    display.textContent += ".";
  }

});
backspaceButton.addEventListener("click", function() {

  if (shouldResetDisplay) {
    if (currentOperator !== null) {
      return;
    }

    shouldResetDisplay = false;
  }

  if (display.textContent.length > 1) {
    display.textContent = display.textContent.slice(0, -1);
  } else {
    display.textContent = "0";
  }

});
//compatibilidad con el keydownn
document.addEventListener("keydown", function(event) {

  numberButtons.forEach(function(button) {

    if (button.dataset.number === event.key) {
      button.click();
    }

  });
operatorButtons.forEach(function(button) {

  if (button.dataset.operator === event.key) {
    button.click();
  }

});
// Ejecutar operación
if (event.key === "Enter" || event.key === "=") {
  event.preventDefault();
  equalsButton.click();
}

// Limpiar calculadora
if (event.key === "Escape") {
  clearButton.click();
}

// Borrar último carácter
if (event.key === "Backspace") {
  event.preventDefault();
  backspaceButton.click();
}

// Introducir decimal
if (event.key === ".") {
  decimalButton.click();
}
});