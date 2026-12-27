// Primitive - can access directly from memory, stored in stack memory and copied when assigned to another variable.Access by value. Primitive data types are immutable, meaning their values cannot be changed once created. The primitive data types in JavaScript include:


// 7 types : String, Number, Boolean, null, undefined, Symbol, BigInt


const score = 100

const id = Symbol('123')
const anotherId = Symbol('123')

console.log(id === anotherId); // false, because each Symbol is unique

const bigNumber = 5857943857092347597349n // BigInt literal, note the 'n' at the end



// Reference (Non-Primitive) - stored in heap memory and copied by reference when assigned to another variable. Reference data types are mutable, meaning their values can be changed after creation. The reference data types in JavaScript include:

// Array, Object, Function

// Is JavaScript a dynamically typed language? Yes, JavaScript is a dynamically typed language, which means that you don't have to specify the data type of a variable when you declare it. The data type is determined at runtime based on the value assigned to the variable. This allows for flexibility in coding but can also lead to unexpected behavior if not managed carefully.

const heros = ["Iron Man", "Spider Man", "Thor", "Hulk"] // Arrays
let myObj = {
    name: "Arpit",
    age: 22
} // Object

const myFunction = function(){
    console.log("Hello World");
} // Function

console.log(typeof heros); // object

console.log(typeof myFunction) // function

// ++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++

// Stack(Primitive), Heap(Non-Primitive) Memory Allocation

let myYoutube = "abd" // stored in stack memory

let anothername = myYoutube // copied by value, stored in stack memory
anothername = "bossabd"

console.log(myYoutube); // abd
console.log(anothername); // bossabd

let userOne = {
    email: "user@google.com",
    upi: "user@upi"
}

let userTwo = userOne // copied by reference, stored in heap memory

userTwo.email = "arpit@google.com"

console.log(userOne.email); // arpit@google.com
console.log(userTwo.email); // arpit@google.com

