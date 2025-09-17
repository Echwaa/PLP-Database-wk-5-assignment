// Part 1: Variables and conditionals
let testVariable = 10;
if (testVariable > 5) {
  console.log("Variable is greater than 5");
} else {
  console.log("Variable is 5 or less");
}

// Part 2: Functions
function greet(name) {
  return `Hello, ${name}!`;
}

function square(num) {
  return num * num;
}

// Part 3: Loops
const numbers = [1, 2, 3, 4, 5];

// Using for loop
for (let i = 0; i < numbers.length; i++) {
  console.log(`Number at index ${i} is ${numbers[i]}`);
}

// Using forEach loop
numbers.forEach((num) => {
  console.log(`Number in foreach: ${num}`);
});

// Part 4: DOM Manipulation
const outputDiv = document.getElementById('output');
const button = document.getElementById('actionButton');

outputDiv.textContent = greet('World');

button.addEventListener('click', () => {
  const squaredValue = square(testVariable);
  outputDiv.textContent = `Square of ${testVariable} is ${squaredValue}`;
});
