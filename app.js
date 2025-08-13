function addFunction(num1, num2, showResult, message) {
    var result = num1 + num2;
    if (showResult) {
        console.log(message + result);
    }
    else {
        console.log('show result is false');
    }
}
var number1;
number1 = 5;
var number2 = 5.4;
var showResult = true;
var message = 'The sum is ';
addFunction(number1, number2, showResult, message);
