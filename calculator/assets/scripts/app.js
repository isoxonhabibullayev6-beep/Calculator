
const nul = 0;

let currentResult = nul;
let valInt = 0
let op

function getInt() {
    return +userInput.value;
}
function equal() {
    if (op == '+') {
        currentResult = valInt + getInt();
    }
    else if (op == '-') {
        currentResult = valInt - getInt();
    }

    else if (op == '*') {
        currentResult = valInt * getInt();

    }
    else if (op == '/') {
        currentResult = valInt / getInt();


    }
    else if (op == '%') {
        currentResult = getInt() / valInt * 100;

    }

    outputResult(currentResult, '');
    userInput.value = currentResult
    valInt = 0
}

function add() {
    valInt += getInt();
    userInput.value = '';
    op = '+';
}
function subtract() {
    valInt += getInt();
    userInput.value = '';
    op = '-';
}
function multiply() {
    valInt += getInt();
    userInput.value = '';
    op = '*';
}
function divide() {
    valInt += getInt();
    userInput.value = '';
    op = '/';
}
function percent() {
    valInt += getInt();
    userInput.value = '';
    op = '%';
}
function clear() {
    currentResult = '';
    outputResult(currentResult, '');
    userInput.value = '';
    valInt = 0;
}
function n1() {
    userInput.value = userInput.value + '1'
}
function n2() {
    userInput.value = userInput.value + '2'
}
function n3() {
    userInput.value = userInput.value + '3'
}
function n4() {
    userInput.value = userInput.value + '4'
}
function n5() {
    userInput.value = userInput.value + '5'
}
function n6() {
    userInput.value = userInput.value + '6'
}
function n7() {
    userInput.value = userInput.value + '7'
}
function n8() {
    userInput.value = userInput.value + '8'
}
function n9() {
    userInput.value = userInput.value + '9'
}
function n0() {
    userInput.value = userInput.value + '0'
}



addBtn.addEventListener('click', add);
subtractBtn.addEventListener('click', subtract);
multiplyBtn.addEventListener('click', multiply);
divideBtn.addEventListener('click', divide);
btnPercent.addEventListener('click', percent);
btn1.addEventListener('click', n1)
btn2.addEventListener('click', n2)
btn3.addEventListener('click', n3)
btn4.addEventListener('click', n4)
btn5.addEventListener('click', n5)
btn6.addEventListener('click', n6)
btn7.addEventListener('click', n7)
btn8.addEventListener('click', n8)
btn9.addEventListener('click', n9)
btn0.addEventListener('click', n0)
btn0.addEventListener('click', n0)
btnC.addEventListener('click', clear)
equalBtn.addEventListener('click', equal);






