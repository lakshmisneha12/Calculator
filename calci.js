const screen = document.getElementById("screen");

function append(value) {
  screen.value += value;
}

function clearScreen() {
  screen.value = "";
}

function deleteChar() {
  screen.value = screen.value.slice(0, -1);
}

function calculate() {
  try {
    let expression = screen.value
      .replace(/sin/g, "Math.sin")
      .replace(/cos/g, "Math.cos")
      .replace(/tan/g, "Math.tan")
      .replace(/log/g, "Math.log10");

    screen.value = eval(expression);
  } catch {
    screen.value = "Error";
  }
}
