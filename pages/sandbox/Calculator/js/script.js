/**
 * Se detta som en grund att utgå ifrån.
 * Det är helt fritt att ändra och ta bort kod om ni
 * önskar lösa problemen med andra metoder.
 */

let lcd = null; // displayen

let memory = 0; // Lagrat/gamlat värdet från display
let arithmetic = null; // Vilken beräkning som skall göras +,-, x eller /
let fullcalculation = ''; // sträng med värdena. 


function init() {
    lcd = document.getElementById('lcd');
    let keyBoard = document.getElementById('keyBoard')
    keyBoard.onclick = buttonClick;
}

/**
 * Händelsehanterare för kalkylatorns tangentbord
 */
function buttonClick(e) {
    let btn = e.target.id; //id för den tangent som tryckte ner

    // kollar om siffertangent är nedtryckt
    if (btn.substring(0, 1) === 'b') {
        let digit = btn.substring(1, 2); // plockar ut siffran från id:et
        addDigit(digit)
    } else { // Inte en siffertangent, övriga tangenter.
        if (btn == "clear") {
            memClear();
        } if (btn == "add" && arithmetic === null) {
            setOperator("+")
        } if (btn == "enter") {
            calculate();
        } if (btn == "sub" && arithmetic === null) {
            setOperator("-")
        } if (btn == "mul" && arithmetic === null) {
            setOperator("*")
        } if (btn == "div" && arithmetic === null) {
            setOperator('/')
        } if (btn == "comma") {
            addComma();
        } if (btn == "copy") {
            navigator.clipboard.writeText(lcd.value);
        }
    }
}

function splitStringOnArithmetic() {
    // Split by operators, then filter out any empty strings from extra spaces, Hämtad
    return fullcalculation.split(/([+\-*/])/).map(item => item.trim()).filter(item => item !== "");
}


/**
 *  Lägger till siffra på display.
 */
function addDigit(digit) {
    lcd.value += digit;
}

/**
 * Lägger till decimaltecken
 */
function addComma() {
    lcd.value += "."
}

/**
 * Sparar operator.
 * +, -, *, /
 */
function setOperator(operator) {
    addDigit(operator);
    arithmetic = operator;
}

/**
 * Beräknar och visar resultatet på displayen.
 */
function calculate() {
    if (lcd.value == "") return;
    fullcalculation = lcd.value;
    let lastValue = null;
    let currentValue = null;
    let calculationArray = splitStringOnArithmetic(fullcalculation);
    for (let index = 0; index < calculationArray.length; index++) {
        const element = calculationArray[index];
        if (lastValue === null && element !== arithmetic) {
            lastValue = parseFloat(element);
            continue;
        }
        if (currentValue === null && element !== arithmetic) {
            currentValue = parseFloat(element);
        }
    }

    console.log(calculationArray);
    console.log(lastValue);
    console.log(currentValue);

    if (arithmetic == null || arithmetic == NaN) {
        lcd.value = "Syntax error!"
    }

    if (arithmetic === "+") {
        lcd.value = lastValue + currentValue;
    } if (arithmetic === "-") {
        lcd.value = lastValue - currentValue;
    } if (arithmetic === "*") {
        lcd.value = lastValue * currentValue;
    } if (arithmetic === "/") {
        lcd.value = lastValue / currentValue;
    }

    if (lcd.value === "NaN") {
        lcd.value = "Syntax error!"
    }

    arithmetic = null;
    isComma = false;
}

/** Rensar display */
function clearLCD() {
    lcd.value = "";
    isComma = false;
}

/** Rensar allt, reset */
function memClear() {
    memory = 0;
    arithmetic = null;
    clearLCD();
}

window.onload = init;
