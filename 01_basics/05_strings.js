const name = "Arpit"
const repoCount = 50

console.log(name + repoCount + " Value"); // Arpit50 Value // Outdated way of concatenating strings and variables

console.log(`Hello my name is ${name} and my repo count is ${repoCount}`); // Hello my name is Arpit and my repo count is 50 // Modern way of concatenating strings and variables using template literals

const gameName = new String('Call of Duty') // String object, not recommended to use

console.log(gameName[0]);
console.log(gameName.__proto__); // String prototype object

console.log(gameName.length);
console.log(gameName.toUpperCase());
console.log(gameName.charAt(2));
console.log(gameName.indexOf('l'));


const newString = gameName.substring(0,4); // Call
const newString1 = gameName.substring(-8,4); // Call

console.log(newString);
console.log(newString1);

const anotherString = gameName.slice(-11,4); // Call
console.log(anotherString);

const newString2 = "    Arpit    "
console.log(newString2);
console.log(newString2.trim()); // Arpit // removes whitespace from both ends of a string

const url = "https://arpit.com/arpit%20sharma"

console.log(url.replace("%20","-")); // https://arpit.com/arpit-sharma // replaces the first occurrence of a substring with another substring

console.log(url.includes('arpit')); // true // checks if a substring is present in a string

console.log(gameName.split(" ")); // [ 'Call', 'of', 'Duty' ] // splits a string into an array of substrings based on a specified delimiter

