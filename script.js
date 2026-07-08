const display = document.getElementById("display");
const buttons = document.querySelectorAll(".buttons button");

let expression = "";

buttons.forEach((button) => {

    button.addEventListener("click", () => {

        const value = button.innerText;

        switch (value) {

            case "AC":
                expression = "";
                display.value = "";
                break;

            case "DEL":
                expression = expression.slice(0, -1);
                display.value = expression;
                break;

            case "=":
                calculate();
                break;

            case "×":
                expression += "*";
                display.value = expression.replace(/\*/g, "×").replace(/\//g, "÷");
                break;

            case "÷":
                expression += "/";
                display.value = expression.replace(/\*/g, "×").replace(/\//g, "÷");
                break;

            default:
                expression += value;
                display.value = expression.replace(/\*/g, "×").replace(/\//g, "÷");
        }

    });

});

function calculate() {

    try {

        let result = eval(expression);

        if (result === undefined) {
            display.value = "";
            expression = "";
            return;
        }

        display.value = result;
        expression = result.toString();

    } catch {

        display.value = "Error";
        expression = "";

    }

}

// Keyboard Support

document.addEventListener("keydown", (e) => {

    const key = e.key;

    if (
        (key >= "0" && key <= "9") ||
        key === "." ||
        key === "+" ||
        key === "-" ||
        key === "*" ||
        key === "/" ||
        key === "%"
    ) {

        expression += key;
        display.value = expression.replace(/\*/g, "×").replace(/\//g, "÷");

    }

    else if (key === "Enter") {

        e.preventDefault();
        calculate();

    }

    else if (key === "Backspace") {

        expression = expression.slice(0, -1);
        display.value = expression.replace(/\*/g, "×").replace(/\//g, "÷");

    }

    else if (key === "Escape") {

        expression = "";
        display.value = "";

    }

});