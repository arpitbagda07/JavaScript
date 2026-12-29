const score = 400
console.log(score);

const balance = new Number(100);
console.log(balance); // [Number: 100] // Number object

console.log(balance.toString()); // 100 // converts a number to a string


console.log(balance.toFixed(2)); // 100.00 // formats a number using fixed-point notation

console.log(balance.toPrecision(4)); // 100.0 // formats a number to a specified length


const hundreds = 1000000;
console.log(hundreds.toLocaleString('en-IN')); // 10,00,000 // formats a number according to the specified locale



// +++++++++++++++++++++ Maths +++++++++++++++++++++

console.log(Math);

// console.log(Math.abs(-4));
// console.log(Math.round(4.7));
// console.log(Math.floor(4.7));
// console.log(Math.ceil(4.7));

console.log(Math.max(4,7,1,9,0)); // 9 // returns the largest of zero or more numbers
console.log(Math.min(4,7,1,9,0)); // 0 // return the smallest of zero or more numbers

console.log(Math.random());
console.log((Math.random()*10) + 1);
console.log(Math.floor(Math.random()*10) + 1);

const min = 10;
const max = 20;

console.log(Math.floor(Math.random() * (max - min + 1)) + min); // generates a random number between min and max (inclusive)
