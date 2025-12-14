let input = document.getElementById("inputText");
let buttons = document.querySelectorAll("button");
let operators = ["+", "-", "*", "/"];
let string = "";
let arr = Array.from(buttons);
arr.forEach(btn => {
    btn.addEventListener("click", (e) => {
        if(e.target.innerHTML === "="){
            try {
                string = eval(string);
                input.value = string;
            } catch {
                input.value = "Error";
                string = "";
            }
        }else if(e.target.innerHTML == "AC"){
            string = "";
            input.value = string;
        }else if(e.target.innerHTML == "DEL"){
            // string = string.substring(0, string.length-1)
            string = string.slice(0, -1); //more modern
            input.value = string;
        }else{
            string += e.target.innerHTML;
            input.value = string;
        }
    })
}); 
// To Let the keyboard can use
document.addEventListener("keydown", (e) => {
    const key = e.key;
    const operators = ["+", "-", "*", "/"];
    // Clear all
    if (key === "Escape") {
        string = "";
        input.value = "";
        return;
    }
    // Delete last
    if (key === "Backspace") {
        string = string.slice(0, -1);
        input.value = string;
        return;
    }
    // Calculate
    if (key === "Enter") {
        try {
            string = eval(string);
            input.value = string;
        } catch {
            input.value = "Error";
            string = "";
        }
        return;
    }
    // Prevent double operators
    if (
        operators.includes(key) &&
        operators.includes(string.slice(-1))
    ) {
        return;
    }
    // Allowed keys
    if (
        (key >= "0" && key <= "9") ||
        operators.includes(key) ||
        key === "."
    ) {
        string += key;
        input.value = string;
    }
});