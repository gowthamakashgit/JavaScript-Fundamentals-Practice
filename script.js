// 1) Even or Odd

// const check = (num) => {
//     if(num % 2 === 0){
//         return "Even";
//     }
//     else{
//         return "Odd";
//     }
// };
// console.log(check(4));
// console.log(check(7));
// console.log(check(0));



// 2) Result Evaluator — Pass or Fail

// function evaluateresult(marks){
// if (marks < 0 || marks > 100) {
//         console.log("Invalid marks") ; 
//         return null;
// }
// else if(marks >= 50){
//     return "Pass";
// }
// else{
//     return "Fail";
// }
// }
// console.log(evaluateresult(75));
// console.log(evaluateresult(40));
// console.log(evaluateresult(120));



// 3) Maximum Finder — Largest of Three Numbers

// const findMax = (a, b, c) => {
//     let max = a;
//     if (b >= max) {
//         max = b;
//     }
//     if (c >= max) {
//         max = c;
//     }
//     return max;
// };
// console.log(findMax(10,25,15));
// console.log(findMax(5,3,8));
// console.log(findMax(9,9,2));



// 4) Accumulator — Sum from 1 to N

// function sumToN(n) {
//     let sum = 0;
//     if (n < 1) {
//         console.log("Invalid input. Please enter a positive integer.");
//         return 0;
//     }
//     for (let i = 1;i <= n;i++) {
//             sum =sum + i;
//         }
//         return sum;
//     } 
// console.log(sumToN(5));
// console.log(sumToN(10));
// console.log(sumToN(-3));
 
        

// 5) Multiplication Table Generator

// function printTable(num) {

//     for (let i = 1; i <= 10; i++) {

//         console.log(num + " x " + i + " = " + (num * i));

//     }
// }

// // Store function in variable
// let table = printTable;

// // Call function using variable
// table(3);



// 6) Digit Counter — Number Length Finder
// function countDigits(num) {
//     let count = 0;
//     while (num >0) {
//         num =Math.floor(num / 10);
//         count++;
//     }
//     return count;
// }
// console.log(countDigits(1234));
// console.log(countDigits(9));
// console.log(countDigits(10000));


// 7) Number Reverser
// function reverseNumber(n) {
//   let reverse = 0;
//   while (n > 0) {
//     let remainder = n % 10;
//     reverse = reverse * 10 + remainder;
//     n = Math.floor(n / 10);
//   }
//   return reverse;
// }
// console.log(reverseNumber(1234));
// console.log(reverseNumber(500));
// console.log(reverseNumber(91));


// 8) Factorial Engine
// function factorial(n) {
//   let result = 1;
//   for (let i = 1; i <= n; i++) {
//     result *= i;
//   }
//   return result;
// }
// console.log(factorial(5));
// console.log(factorial(3));
// console.log(factorial(01));

// 9) Prime Validator
// function isPrime(n) {
//   for (let i = 2; i < n; i++) {
//     if (n % i === 0) {
//               return false;
//  }
//   }
//   return true;
// }

// console.log(isPrime(7));   
// console.log(isPrime(10)); 
// console.log(isPrime(2));



// 10) Pattern Builder — Star Triangle
function printPattern(n) {
  for (let i = 1; i <= n; i++) {
    let row = "";
    for (let j = 1; j <= i; j++) {
      row += "*";
    }
    console.log(row);
  }
}
printPattern(4);
