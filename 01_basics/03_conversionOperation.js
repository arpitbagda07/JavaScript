// let score = "33"
// let score = "33abc"
// let score = null
// let score = undefined
let score = true

console.log(typeof score);
console.log(typeof (score));

let valueInNumber = Number(score); // convert string to number
console.log(typeof valueInNumber);
console.log(valueInNumber);



// if score is a number then output will be number.
// if score is a string then output will be string.
// if score is "33abc" then output will be NaN (Not a Number) and type will be number after conversion.
// if score is null then output is object, object,number, 0.


let isLoggedIn = "Arpit";

let booleanIsLoggedIn = Boolean(isLoggedIn); 
console.log(booleanIsLoggedIn);

// 1 => true; 0 => false
// "" => false; "Arpit" => true

let someNumber = 23

let stringNumber = String(someNumber)
console.log(stringNumber)
console.log(typeof stringNumber)