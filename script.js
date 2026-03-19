let display = document.getElementById("display");

function append(value) {
  display.value += value;
}

function clearDisplay() {
  display.value = "";
}

function calculate() {
  try {
    let input = display.value;
    if (input.includes('%')) {
      input = input.replace(/(\d+(\.\d+)?)%/g, (match, p1) => parseFloat(p1) / 100);
    }
    display.value = eval(input);
  } catch {
    display.value = "Error";
  }
}