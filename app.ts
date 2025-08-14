function sum(num1: number, num2: number){
  return num1 + num2;
}

function getResult(num: number) {
  let resultString = `Result: ${num}`;
  return resultString
}

let addOrGetResult: (num1: number, num2: number) => number;
let getResultFunction: (num: number) => string

addOrGetResult = sum;
getResultFunction = getResult;