const firstInput = document.querySelector('.js-input-1') as HTMLInputElement;
const secondInput = document.querySelector('.js-input-2') as HTMLInputElement;
const buttonElem = document.querySelector('.js-submit-button');

function add(num1 : number, num2 : number) {
  return num1 + num2;
}

buttonElem?.addEventListener('click', () => {
  console.log(`The sum is ${add(+firstInput.value, +secondInput.value)}`)
})