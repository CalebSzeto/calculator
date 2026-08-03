function add(number1, number2){
    const total = num1 + num2;
    const roundedTotal = roundedToHundredth(total);
    display.textContent = `${roundedTotal}`;
    num1 = roundedTotal;
    resetValues();
    num1NewCal = true;
}

function subtract(number1, number2){
    const total = num1 - num2
    const roundedTotal = roundedToHundredth(total);
    display.textContent = `${roundedTotal}`;
    num1 = roundedTotal;
    resetValues();
    num1NewCal = true;
}

function multiply(number1, number2){
    const total = num1 * num2
    const roundedTotal = roundedToHundredth(total);
    display.textContent = `${roundedTotal}`;
    num1 = roundedTotal;
    resetValues();
    num1NewCal = true;
}

function division(number1, number2){
    const total = num1 / num2
    const roundedTotal = roundedToHundredth(total);
    display.textContent = `${roundedTotal}`;
    num1 = roundedTotal;
    resetValues();
    num1NewCal = true;
}
function module(number1,number2){
    const total = num1 % num2
    const roundedTotal = roundedToHundredth(total);
    display.textContent = `${roundedTotal}`;
    num1 = roundedTotal;
    resetValues();
    num1NewCal = true;
}

function roundedToHundredth(value){
    return Math.round(value * 100)/100;
}

function operate(number1, operator, number2){
    //Prevent operation when num1 and operator is defined but num2 hasn't been defined yet
    if(typeof number1 !== "object" && typeof operator !== "undefined" && typeof number2 === "object"){return;}


    //Prevent division by 0 in / and % buttons
    if(number2 === 0 && (operator === "/" || operator === "%")){    
        display.textContent = "Invalid Operation!";
        resetValues();
        num1 = null;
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


    //Ensures the new value is assigned to new num1 in the new calculation if zero was clicked
    if(typeof operator === "undefined" && num1NewCal){
        num1 = this.textContent;
        display.textContent = `${num1}`;
        num1NewCal = false;
        return;
    }

    //Ensures num1 values are added to num1 and display container, +null = 0 as adding undefined will break display
    if(typeof operator === "undefined"){
        num1 = +(+num1 + this.textContent);
        display.textContent = `${num1}`;
        return;
    }
    //Ensures num2 values are added to num2 and display container
    if(typeof operator !== "undefined"){
        num2 = +(+num2 + this.textContent);
        display.textContent += `${this.textContent}`;
        return;
    }
    
}

function updateOperator(){
    //Prevent double operators
    if(typeof operator !== "undefined"){return;}

    //Prevent uses of operator in the beginning before num1 and num2 is pressed
    if(typeof num1 === "object" && typeof num2 === "object"){return;}
    
    //Assigned operator to display and operator var
    operator = this.textContent;
    display.textContent += operator;
}

function resetValues(){
    operator = void 0;
    num2 = null;
}

function clear(){
    resetValues()
    num1 = null;
    num1NewCal = false;
    display.textContent = "";
}

function decimal(){
   
    return;
}

let num1 = null;
let num2 = null;
let num1NewCal = false; 
let operator;

const numberBtns = document.querySelectorAll(".number");
const operatorBtn = document.querySelectorAll(".operator")
const display = document.querySelector(".display");
const equal = document.querySelector(".equal");
const clearBtn = document.querySelector(".clear");
const decimalBtn = document.querySelector(".decimal-dot")

numberBtns.forEach((element) => element.addEventListener("click", updateNumber));
operatorBtn.forEach((element) => element.addEventListener("click", updateOperator))

decimalBtn.addEventListener("click", decimal);
equal.addEventListener("click",() => operate(num1, operator, num2));
clearBtn.addEventListener("click", clear)





