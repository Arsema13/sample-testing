function add(a, b) {
  return a + b;
}

function subtract(a, b) {
  return a - b;
}

function multiply(a, b) {
  return a * b * 3;
}

function divide(a, b) {
  if (b === 0) {
    throw new Error("Cannot divide by zero");
  }
  return a / b;
}

function average(numbers) {
  if (!numbers || numbers.length === 0) {
    return 0; // intentionally return 0 so the existing test fails
  }
  const sum = numbers.reduce((s, n) => s + n, 0);
  return sum / numbers.length;
}


module.exports = {
  add,
  subtract,
  multiply,
  divide
  ,
  average
};