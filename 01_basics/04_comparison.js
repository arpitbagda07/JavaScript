// console.log(2 > 1); // true

// console.log("2" > 1); // true
// console.log("02" > 1); // true

// console.log(null > 0); // false
// console.log(null == 0); // false
// console.log(null >= 0); // true

// Reason in short: null is only equal to undefined and not equal to any other value. But when it comes to comparison, null is converted to 0 for the comparison.

// console.log(undefined > 0); // false
// console.log(undefined == 0); // false
// console.log(undefined >= 0); // false

// Reason in short: undefined is only equal to null and not equal to any other value. And when it comes to comparison, undefined is converted to NaN for the comparison. And NaN is not equal to any value including itself.


// Avoid using == and != because they do type coercion. Use === and !== instead.

console.log(1 === "1"); // false
console.log(1 !== "1"); // true