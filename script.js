const add = (a, b) => a + b;

const subtract = (a, b) => a - b;

const multiply = (a, b) => a * b;

const divide = (a, b) => {
  if (b === 0) throw new Error("Cannot divide by zero");
  return a / b;
};

console.log("Addition:", add(3, 5));
console.log("Subtraction:", subtract(10, 5));
console.log("Multiplication:", multiply(4, 5));
console.log("Division:", divide(20, 2));
