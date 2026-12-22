const num1Input = document.getElementById("num1");
const num2Input = document.getElementById("num2");
const resultDisplay = document.getElementById("result");

// Separate functions for each calculation
function add(a, b) {
    return a + b;
}

function subtract(a, b) {
    return a - b;
}

function multiply(a, b) {
    return a * b;
}

function divide(a, b) {
    if (b === 0) {
        return "Error: Cannot divide by zero!";
    }
    return a / b;
}

function performCalculation(operation) {
    const val1 = parseFloat(num1Input.value);
    const val2 = parseFloat(num2Input.value);

    if (isNaN(val1) || isNaN(val2)) {
        resultDisplay.textContent = "Please enter valid numbers.";
        return;
    }

    const answer = operation(val1, val2);
    resultDisplay.textContent = "Result: " + answer;
}

// Event listeners for button clicks
document.getElementById("addBtn").addEventListener("click", () => performCalculation(add));
document.getElementById("subBtn").addEventListener("click", () => performCalculation(subtract));
document.getElementById("mulBtn").addEventListener("click", () => performCalculation(multiply));
document.getElementById("divBtn").addEventListener("click", () => performCalculation(divide));
