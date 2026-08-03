function add(number1, number2){
    const total = +number1 + +number2;
    const roundedTotal = roundedToHundredth(total);
    display.textContent = `${roundedTotal}`;
    num1 = `${roundedTotal}`; //keep num1 as a string
    resetValues();
    num1NewCal = true;
}

function subtract(number1, number2){
    const total = +number1 - +number2
    const roundedTotal = roundedToHundredth(total);
    display.textContent = `${roundedTotal}`;
    num1 = `${roundedTotal}`;
    resetValues();
    num1NewCal = true;
}

function multiply(number1, number2){
    const total = +number1 * +number2
    const roundedTotal = roundedToHundredth(total);
    display.textContent = `${roundedTotal}`;
    num1 = `${roundedTotal}`;
    resetValues();
    num1NewCal = true;
}

function division(number1, number2){
    const total = +number1 / +number2
    const roundedTotal = roundedToHundredth(total);
    display.textContent = `${roundedTotal}`;
    num1 = `${roundedTotal}`;
    resetValues();
    num1NewCal = true;
}
function module(number1,number2){
    const total = +number1 % +number2
    const roundedTotal = roundedToHundredth(total);
    display.textContent = `${roundedTotal}`;
    num1 = `${roundedTotal}`;
    resetValues();
    num1NewCal = true;
}

function roundedToHundredth(value){
    return Math.round(value * 100)/100;
}

function operate(number1, operator, number2){

    // Clean up single decimals before calculating to prevent code breaking like ex: 5 + . = NaN
    if (number1 === ".") number1 = "0";
    if (number2 === ".") number2 = "0";

    //Prevent operation when num1 and operator is defined but num2 hasn't been defined yet
    if(number1 !== "" && typeof operator !== "undefined" && number2 === ""){return;}


    //Prevent division by 0 in / and % buttons
    if(+number2 === 0 && (operator === "/" || operator === "%")){    
        display.textContent = "Invalid Operation!";
        resetValues();
        num1 = "";
        return;
    }

    if (operator === "+"){
        add(number1, number2);
    }else if(operator === "-"){
        subtract(number1,number2);
    }else if(operator === "*"){
        multiply(number1,number2);
    }else if(operator === "/"){
        division(number1,number2);
    }else if(operator === "%"){
        module(number1,number2);
    }
}

function updateNumber(){
    // Clear error message if user starts typing a new number
    if(display.textContent === "Invalid Operation!") {
        clear();
    }
    //Ensures the new value is assigned to new num1 in the new calculation if new value was clicked
    if(typeof operator === "undefined" && num1NewCal){
        num1 = this.textContent;
        display.textContent = this.textContent;
        num1NewCal = false;
        return;
    }

    //Ensures num1 values are added to num1 and display container, +null = 0 as adding undefined will break display
    if(typeof operator === "undefined" && !num1NewCal){
        num1 = num1 + this.textContent;
        display.textContent += this.textContent;
        return;
    }
    //Ensures num2 values are added to num2 and display container
    if(typeof operator !== "undefined"){
        num2 = num2 + this.textContent;
        display.textContent += this.textContent;
        return;
    }
    
}

function updateOperator(){
    // Clear error message if user starts typing a new number
    if(display.textContent === "Invalid Operation!") {
        clear();
    }
    //Prevent adding operator after Invalid operation
    if(display.textContent === "Invalid Operation!") {return;}

    //Prevent double operators
    if(typeof operator !== "undefined"){return;}

    
    //Prevent using operator before num1 and num2 have been assigned a value;
    if(num1 === ""){
        return;
    }
    //Assigned operator to display and operator var
    operator = this.textContent;
    display.textContent += operator;
}

function resetValues(){
    operator = void 0;
    num2 = "";
}

function clear(){
    resetValues()
    num1 = "";
    num1NewCal = false;
    display.textContent = "";
}

function backspace(){
    //If you want to remove the invalid screen error message
    if(display.textContent === "Invalid Operation!") {
        clear();
        return;
    }

    //Delete the characters of num2 if not empty
    if(num2 != ""){
        num2 = String(num2).slice(0,-1);
        display.textContent = display.textContent.slice(0,-1);
        return;
    }

    //Handle the operator when num2 is empty
    if(typeof operator != "undefined"){
        display.textContent = display.textContent.slice(0,-1);
        operator = void 0;
        num1NewCal = false;
        return;
    }

    //If num1 only exist, you can start deleting
    if(num1 != ""){
        num1 = String(num1).slice(0,-1);
        display.textContent = display.textContent.slice(0,-1);
        num1NewCal = false; //allow for future adding of values in updateNumbers
        return;
    }
}

function decimal(){
    // Clear error message if user starts typing a new number
    if(display.textContent === "Invalid Operation!") {
        clear();
    }
    //Prevent adding operator after Invalid operation
    if(display.textContent === "Invalid Operation!") {return;}
    
    // If num1 is empty and decimal is pressed, display "0."
    if (num1 === "" && typeof operator === "undefined") {
        num1 = "0.";
        display.textContent = "0.";
        return;
    }

    // If we complete a new calculation and want a decimal, add a zero.
    if(num1NewCal && typeof operator === "undefined"){
        num1 = "0.";
        display.textContent = num1;
        num1NewCal = false;
        return;
    }

    //Add a decimal point if num1 doesn't have one already
    if(!`${num1}`.includes(".")&& typeof operator === "undefined"){
        display.textContent += ".";
        num1 = num1 + ".";
        return;
    }
    //Add a decimal point if num2 doesn't have one already
    if(!`${num2}`.includes(".") && typeof operator !== "undefined"){
        display.textContent += ".";
        num2 = num2 + ".";
        return;
    }
   
}

let num1 = "";
let num2 = "";
let num1NewCal = false; 
let operator;

const numberBtns = document.querySelectorAll(".number");
const operatorBtn = document.querySelectorAll(".operator")
const display = document.querySelector(".display");
const equal = document.querySelector(".equal");
const clearBtn = document.querySelector(".clear");
const decimalBtn = document.querySelector(".decimal-dot")
const backspaceBtn = document.querySelector(".backspace");

numberBtns.forEach((element) => element.addEventListener("click", updateNumber));
operatorBtn.forEach((element) => element.addEventListener("click", updateOperator))

decimalBtn.addEventListener("click", decimal);
equal.addEventListener("click",() => operate(num1, operator, num2));
clearBtn.addEventListener("click", clear)
backspaceBtn.addEventListener("click",backspace);





