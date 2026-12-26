
let display = document.getElementById("display");

// Display numbers and operators
function append(value) {
    if (display.value === "Error") {
        display.value = "0";
    }

    if (display.value === "0" && /^[0-9.]$/.test(value)) {
        display.value = value;
    } else {
        display.value += value;
    }
}

// Clear all values
function clearDisplay() {
    display.value = "0";
}

// Delete last digit
function deleteLast() {
    display.value = display.value.slice(0, -1) || "0";
}

// Calculate result
function calculate() {
    try {
        let expression = display.value;

        if (!/^[0-9+\-*/%.() ]+$/.test(expression)) {
            throw new Error("Invalid");
        }

        // Percentage calculation
        expression = expression.replace(
            /(\d+\.?\d*)%/g, "($1/100)"
        );

        let result = Function(
            '"use strict"; return (' + expression + ')'
        )();

        if (!Number.isFinite(result)) {
            throw new Error("Invalid");
        }

        display.value = Number(result.toFixed(10)).toString();

    } catch {
        display.value = "Error";
    }
}

// Square calculation
function square() {
    let number = Number(display.value);
    display.value = number * number;
}

// Square root calculation
function sqrt() {
    let number = Number(display.value);

    if (number < 0) {
        display.value = "Error";
    } else {
        display.value = Math.sqrt(number);
    }
}
