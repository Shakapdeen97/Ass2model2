function getValues() {
  var x = parseFloat(document.getElementById("numX").value);
  var y = parseFloat(document.getElementById("numY").value);
  return { x: x, y: y };
}

// Show the result on screen
function showResult(expression, answer) {
  document.getElementById("expression").textContent = expression;
  document.getElementById("answer").textContent = answer;
}

// Addition function
function add(x, y) {
  return x + y;
}

// Subtraction function
function sub(x, y) {
  return x - y;
}

// Multiplication function
function mul(x, y) {
  return x * y;
}

// Division function
function div(x, y) {
  return x / y;
}

// Square root function
function squareRoot(x) {
  return Math.sqrt(x);
}

// Cube root function
function cubeRoot(x) {
  return Math.cbrt(x);
}

// Power function
function power(x, y) {
  return Math.pow(x, y);
}

// Main calculate function
function calculate(operation) {
  var values = getValues();
  var x = values.x;
  var y = values.y;
  var result;

  if (operation === "add") {
    result = add(x, y);
    showResult(x + " + " + y + " =", result);
  }

  if (operation === "sub") {
    result = sub(x, y);
    showResult(x + " - " + y + " =", result);
  }

  if (operation === "mul") {
    result = mul(x, y);
    showResult(x + " x " + y + " =", result);
  }

  if (operation === "div") {
    if (y === 0) {
      showResult(x + " / 0 =", "Cannot divide by zero");
      return;
    }
    result = div(x, y);
    showResult(x + " / " + y + " =", result);
  }

  if (operation === "sqrt") {
    if (x < 0) {
      showResult("sqrt(" + x + ")", "Invalid: negative number");
      return;
    }
    result = squareRoot(x);
    showResult("sqrt(" + x + ") =", result);
  }

  if (operation === "cbrt") {
    result = cubeRoot(x);
    showResult("cbrt(" + x + ") =", result);
  }

  if (operation === "pow") {
    result = power(x, y);
    showResult(x + " ^ " + y + " =", result);
  }
}

// Clear everything
function clearAll() {
  document.getElementById("numX").value = "";
  document.getElementById("numY").value = "";
  document.getElementById("expression").textContent = "Enter values and select an operation";
  document.getElementById("answer").textContent = "—";
}