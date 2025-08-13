var firstInput = document.querySelector('.js-input-1');
var secondInput = document.querySelector('.js-input-2');
var buttonElem = document.querySelector('.js-submit-button');
function add(num1, num2) {
    return num1 + num2;
}
buttonElem === null || buttonElem === void 0 ? void 0 : buttonElem.addEventListener('click', function () {
    console.log("The sum is ".concat(add(+firstInput.value, +secondInput.value)));
});
