let display = document.getElementById("display");

let buttons = document.querySelectorAll(".btn");
let clearBtn = document.getElementById("clear");
let equalsBtn = document.getElementById("equals");

let currentInput = "";
let operator = "";
let previousValue = "";

// Handle number & operator buttons
buttons.forEach(button => {
    button.addEventListener("click", () => {
        let value = button.getAttribute("data-value");
        currentInput += value;
        display.value = currentInput;
    });
});

// Clear button
clearBtn.addEventListener("click", () => {
    currentInput = "";
    operator = "";
    previousValue = "";
    display.value = "";
});

// Operator buttons (+, -, *, /)
document.querySelectorAll(".operator").forEach(opBtn => {
    opBtn.addEventListener("click", () => {
        if (currentInput === "") return;

        previousValue = currentInput;
        operator = opBtn.getAttribute("data-value");
        currentInput = "";
    });
});

// Equals button
equalsBtn.addEventListener("click", () => {
    if (currentInput === "" || previousValue === "" || operator === "") return;

    let num1 = parseFloat(previousValue);
    let num2 = parseFloat(currentInput);
    let result = 0;

    switch (operator) {
        case "+": result = num1 + num2; break;
        case "-": result = num1 - num2; break;
        case "*": result = num1 * num2; break;
        case "/": 
            result = num2 === 0 ? "Error" : num1 / num2; 
            break;
    }

    display.value = result;
    currentInput = result.toString();
});
