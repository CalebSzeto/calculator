function add(number1, number2){
    const total = num1 + num2;
    const roundedTotal = roundedToHundredth(total);
    display.textContent = `${roundedTotal}`;
    num1 = roundedTotal;
    resetValues();
}

function subtract(number1, number2){
    const total = num1 - num2
    const roundedTotal = roundedToHundredth(total);
    display.textContent = `${roundedTotal}`;
    num1 = roundedTotal;
    resetValues();
}

function multiply(number1, number2){
    const total = num1 * num2
    const roundedTotal = roundedToHundredth(total);
    display.textContent = `${roundedTotal}`;
    num1 = roundedTotal;
    resetValues();
}

function division(number1, number2){
    const total = num1 / num2
    const roundedTotal = roundedToHundredth(total);
    display.textContent = `${roundedTotal}`;
    num1 = roundedTotal;
    resetValues();
}
function module(number1,number2){
    const total = num1 % num2
    const roundedTotal = roundedToHundredth(total);
    display.textContent = `${roundedTotal}`;
    num1 = roundedTotal;
    resetValues();
}

function resetValues(){
    operator = void 0;
    num2 = void 0;
    countNum2 = 0;
    countNum1 = 0;
}

function roundedToHundredth(value){
    return Math.round(value * 100)/100;
}

function operate(num1, operator, num2){
    //Prevent operation when num1 and operator is defined but num2 hasn't been defined yet
    if(typeof num1 !== "undefined" && typeof operator !== "undefined" && typeof num2 === "undefined"){return;}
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
    //Check the num2 has a number already, and if so only runs if num2 don't have two digits
     if(typeof num1 !== "undefined" && typeof operator !== "undefined" && (typeof num2 === "undefined" || typeof num2 !== "undefined") && countNum2 < 1){
        num2 = +this.textContent;
        display.textContent += `${num2}`;
        countNum2++;
        return;
    }
    //Check the num2 has a number already, and if so only runs if num2 don't have two digits, but at least 1.
     if(typeof num1 !== "undefined" && typeof operator !== "undefined" && (typeof num2 === "undefined" || typeof num2 !== "undefined") && countNum2 < 2){
        const removingLastDigit = display.textContent;
        display.textContent = removingLastDigit.slice(0,-1); 
        num2 = +(num2 + this.textContent);
        display.textContent += `${num2}`;
        countNum2++;
        return;
    }

    //Runs if num1 and operate have a value, and doesn't have two digits yet, but at least 1
    if(typeof num1 !== "undefined" && typeof operator !== "undefined" && countNum1 < 2 && countNum2 < 1){
        num2 = +this.textContent;
        display.textContent += `${num2}`;
        countNum1++;
        return;
    }
    //Runs if num1 is undefined, or wanting to start a new num1, meaning when the digit is not two digit
    if((typeof num1 === "undefined" || typeof num1 !== "undefined") && typeof operator === "undefined" && countNum1 < 1 && countNum2 < 1){
        num1 = +this.textContent;
        display.textContent = `${num1}`;
        countNum1++;
        return;
    }
    //Runs if num1 has a number, wants more than 1 digit but no operator value
    if(typeof num1 === "number" && typeof operator === "undefined" && countNum1 < 2 && countNum2 < 1){
        num1 =  +(num1 + this.textContent);
        display.textContent = `${num1}`;
        countNum1++;
        return;
    }
    
}

function updateOperator(){
    //Prevent double operators
    if(typeof operator !== "undefined"){return;}

    //Prevent uses of operator in the beginning before num1 and num2 is pressed
    if(typeof num1 === "undefined" && typeof num2 === "undefined"){return;}

    operator = this.textContent;
    display.textContent += operator;
}
let num1;
let num2;
let operator;
let countNum1 = 0;
let countNum2 = 0;

const numberBtns = document.querySelectorAll(".number");
const operatorBtn = document.querySelectorAll(".operator")
const display = document.querySelector(".display");
const equal = document.querySelector(".equal");

numberBtns.forEach((element) => element.addEventListener("click", updateNumber));
operatorBtn.forEach((element) => element.addEventListener("click", updateOperator))

equal.addEventListener("click",() => operate(num1, operator, num2));






