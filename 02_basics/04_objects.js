// const tinderUser = new Object() // -> singleton object is created using constructor function.

const tinderUser = {} // -> object is created using literals. It is not singleton object.

tinderUser.id = "123abc";
tinderUser.name = "Arpit";
tinderUser.isLoggedIn = false;

// console.log(tinderUser);

const regularUser = {
    email: "some@gmail.com",
    fullname: {
        userFullname: {
            firstName: "Arpit",
            LastName: "Sharma"
        }
    }
}

// console.log(regularUser.fullname.userFullname.firstName); // -> to access the nested object we can use dot notation.

const obj1 = {1: "a", 2: "b"}
const obj2 = {3: "c", 4: "d"}

// const obj3 = { obj1, obj2 } // -> using object literals we can merge two objects into one object. But it will create nested object.


const obj3 = Object.assign({}, obj1, obj2) // -> using Object.assign() method we can merge two objects into one object.


// const obj3 = {...obj1, ...obj2} // -> using spread operator we can merge two objects into one object.

const user = [
    {
        id: 1,
        email: "abd@gmail.com"
    },
    {
        id: 1,
        email: "abd@gmail.com"
    },
    {
        id: 1,
        email: "abd@gmail.com"
    },
    {
        id: 1,
        email: "abd@gmail.com"
    }
]

user[1].email
console.log(tinderUser);

console.log(Object.keys(tinderUser)); // -> it will give the keys of the object in an array.

console.log(Object.values(tinderUser)); // -> it will give the values of the object in an array.

console.log(Object.entries(tinderUser)); // -> it will give the key value pairs of the object in an array.

console.log(tinderUser.hasOwnProperty('isLoggedIn')); // -> it will check if the object has the property or not. It will return true or false.



// Destructuring of object

const course = {
    courseName: "JavaScript in hindi",
    price: "999",
    courseInstructor: "Arpit Sharma"
}

// course.courseInstructor

const {courseInstructor} = course // -> destructuring of object. It will create a variable with the same name as the key of the object.
console.log(courseInstructor);

const {courseInstructor: instructor} = course // -> destructuring of object. It will create a variable with the name 'instructor' and assign the value of 'courseInstructor' key to it.
console.log(instructor);




// what is API means ? 
// -> API means Application Programming Interface. It is a set of rules and protocols that allows different software applications to communicate with each other. It defines the methods and data formats that applications can use to request and exchange information. APIs are used to enable integration between different systems, allowing them to work together and share data seamlessly.\

// {
//     "name": "Arpit",
//     "age": 18,
//     "email": "arpit@google.com"
// }


// {
//     {},
//     {},
//     {}
// }

