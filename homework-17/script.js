// 1. Arrow Function და ორი რიცხვის დაჯამება:
// დაწერე Arrow Function, რომელიც მიიღებს ორ რიცხვს და დააბრუნებს მათ ჯამს. მაგალითად: const add = (a, b) => a + b;

plus = (num1, num2) => console.log(num1 + num2);
plus(3, 7);

// 2. დაწერე Anonymous ფუნქცია, რომელიც მიიღებს ორ რიცხვს და დააბრუნებს მათ შორის სხვაობას. მაგალითად: (function(a, b) { return a - b; })(8, 3);

const add = function (a, b) {
  return a - b;
};
console.log(add(23, 5));

// 3. Arrow Function
// დაწერე რომელიც მიიღებს ერთ რიცხვს და შეამოწმებს, არის თუ არა ის ლუწი (თუ ლუწია დააბრუნებს true). მაგალითად: const isEven = (num) => num % 2 === 0;

const checkIfOdd = (number) => {
  if (number % 2 == 0) {
    return "Number is even";
  } else {
    return "Number is odd";
  }
};
console.log(checkIfOdd(3));

// 4. Callback Function და გამრავლება:
// დაწერე ფუნქცია, რომელიც მიიღებს ორ რიცხვს და Callback ფუნქციას, რომელიც გამოიყენებს ამ რიცხვების ნამრავლის დასათვლელად:

function add1(num3, num4) {
  console.log(num3 + num4);
}
function remove(num3, num4) {
  console.log(num3 - num4);
}
function calculator(num3, num4, callback) {
  return callback(num3, num4);
}
calculator(5, 6, add1);

// 5. Arrow Function და რიცხვის დადებითობის შემოწმება:
// Arrow Function, რომელიც მიიღებს ერთ რიცხვს და შეამოწმებს, არის თუ არა ის დადებითი. მაგალითად: const isPositive = (num) => num > 0;

const checkIfNegative = (num5) => {
  if (num5 < 0) {
    return "რიცხვი არარის დადებითი";
  } else {
    return "რიცხვი არის დადებითი";
  }
};
console.log(checkIfNegative(-5));

// 6. დაწერე Anonymous ფუნქცია, რომელიც მიიღებს რიცხვს და დააბრუნებს მის გაორმაგებულ მნიშვნელობას. მაგალითად: (function(n) { return n * 2; })(5);

const multiplyByTwo = function (num6) {
  return num6 * 2;
};
console.log(multiplyByTwo(500));

// 7. დაწერე ფუნქცია, რომელიც მიიღებს რიცხვს და Callback ფუნქციას, რომელიც დააბრუნებს ამ რიცხვის გაორმაგებულ მნიშვნელობას:

function callbackDouble(num7) {
  console.log(num7 * 2);
}
function double(num7, callback) {
  return callback(num7, callback);
}
double(1337, callbackDouble);

// 8. Arrow Function და რიცხვის ნაშთის შემოწმება:
// Arrow Function, რომელიც შეამოწმებს, თუ ნაშთია რიცხვის გაყოფისას 3-ზე (მაგალითად, არის თუ არა რიცხვი 3-ზე გაყოფადი).
// მაგალითად: const isDivisibleByThree = (num) => num % 3 === 0;

const isDivisibleByThree = (num8) => {
  if (num8 % 3 === 0) {
    return "is divsible by three";
  } else {
    return "is not divisible by three";
  }
};

console.log(isDivisibleByThree(3));

// 9. Callback Function და რიცხვის გადამოწმება:
// დაწერე ფუნქცია, რომელიც მიიღებს რიცხვს და Callback ფუნქციას, და გამოიძახებს Callback-ს, რომ შეამოწმოს, არის თუ არა ეს რიცხვი ლუწი.

function isEven(num9) {
  return num9 % 2 === 0;
}
function isOddOrEven(num9, callback) {
  return callback(num9, callback);
}
console.log(isOddOrEven(131, isEven));

// 10. Arrow Function და რიცხვის კუბის გამოთვლა:
// Arrow Function, რომელიც მიიღებს რიცხვს და დააბრუნებს მის კუბს. მაგალითად: const cube = (num) => num * num * num;

const checkCube = (num10) => {
  return num10 * num10 * num10;
};
console.log(checkCube(5));

// 11. Callback Function და მარტივი გამრავლება:
// დაწერე ფუნქცია, რომელიც მიიღებს ორ რიცხვს და Callback ფუნქციას, რომელიც დააბრუნებს მათ ნამრავლს.

function multiplyNumber(num11, num12) {
  return num11 * num12;
}
function twoX(num11, num12, callback) {
  return multiplyNumber(num11, num12, callback);
}
console.log(twoX(5, 5));

// 12. Arrow Function და რიცხვის დადებითობის შემოწმება:
// Arrow Function, რომელიც შეამოწმებს, არის თუ არა რიცხვი ნულზე მეტი. მაგალითად: const isGreaterThanZero = (num) => num > 0;

const isNegative = (num13) => {
  if (num13 < 0) {
    return "Number is Negative";
  } else {
    return "number is positive";
  }
};
console.log(isNegative(4));

// 13. დაწერე Anonymous ფუნქცია, რომელიც მიიღებს ერთ რიცხვს და დააბრუნებს მის ნახევარს. მაგალითად: (function(n) { return n / 2; })(10);
// Callback Function და რიცხვის დამატება:

const returnHalf = function (num14) {
  return num14 / 2;
};
console.log(returnHalf(110));

// 14. დაწერე ფუნქცია, რომელიც მიიღებს ორ რიცხვს და Callback ფუნქციას, რომელიც შეაჯამებს ამ რიცხვებს.

function numbersEqual(num15, num16) {
  return num15 + num16;
}
function putTogether(num15, num16, callback) {
  return numbersEqual(num15, num16, callback);
}
console.log(numbersEqual(30, 5));

// 15. Arrow Function, რომელიც მიიღებს ერთ რიცხვს და დააბრუნებს მის კვადრატს. მაგალითი: const square = (num) => num * num;

const square = (num17) => {
  return num17 * num17;
};
console.log(square(3));
