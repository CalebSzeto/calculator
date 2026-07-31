function add(number1, number2){
    const total = num1 + num2;
    display.textContent = `${total}`;
    operator = void 0;
    num1 = total;
}

function subtract(number1, number2){
    const total = num1 - num2
    display.textContent = `${total}`;
    operator = void 0;
    num1 = total;
}

function multiply(number1, number2){
    const total = num1 * num2
    display.textContent = `${total}`;
    operator = void 0;
    num1 = total;
}

function division(number1, number2){
    const total = num1 / num2
    display.textContent = `${total}`;
    operator = void 0;
    num1 = total;
}
function module(number1,number2){
    const total = num1 % num2
    display.textContent = `${total}`;
    operator = void 0;
    num1 = total;
}

function operate(num1, operator, num2){
    if (operator === "+"){
        add(num1, num2);
    }else if(operator === "-"){
        subtract(num1,num2);
    }else if(operator === "*"){
        multiply(num1,num2);
    }else if(operator === "/"){
        division(num1,num2);
    }else if(operator === "%"){
        module(num1,num2);
    }
}


function updateNumber(){
    if(typeof num1 !== "undefined" && typeof operator !== "undefined"){
        num2 = +this.textContent;
        display.textContent += `${num2}`;
        return;
    }
    num1 = +this.textContent;
    display.textContent = `${num1}`;
}

function updateOperator(){
    operator = this.textContent;
    display.textContent += operator;
}
let num1;
let num2;
let operator;

const numberBtns = document.querySelectorAll(".number");
const operatorBtn = document.querySelectorAll(".operator")
const display = document.querySelector(".display");
const equal = document.querySelector(".equal");

numberBtns.forEach((element) => element.addEventListener("click", updateNumber));
operatorBtn.forEach((element) => element.addEventListener("click", updateOperator))

equal.addEventListener("click",() => operate(num1, operator, num2));






