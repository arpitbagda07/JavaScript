// singleton means when we create and object with constructor tehen singleton object is created.
// object.create


// if object is created by literals then it is not singleton

// object literals

const mySym = Symbol("key1");

const JsUser = {
    name: "Arpit",
    "full name": "Arpit Sharam",
    age: 18,
    // mySym: "myKey1",
    [mySym]: "mykey1",
    location: "Jaipur",
    email: "arpit@google.com",
    isLoggedIn: false,
    lastLogInDays: ["Monday", "Saturday"]
}


// console.log(JsUser.email);
// console.log(JsUser["email"]);
// console.log(JsUser["full name"]); // it is the only way to access the string type key. 
// console.log(JsUser.mySym); // it will give the value of mySym key not the symbol key.
// console.log(typeof JsUser.mySym);
// console.log(JsUser[mySym]); // it will give the value of symbol key.
// console.log(typeof JsUser[mySym]); // it will give the key type as symbol.





// JsUser.email = "arpitbagda@google.com";
// Object.freeze(JsUser); // it will freeze the object and we can't change the value of any key of that object.

// JsUser.email = "arpit@chatgpt.com"; // it will not change the value of email key because we freezed the object.
// console.log(JsUser);

JsUser.greeting = function(){
    console.log("Hello JsUser");
}

console.log(JsUser.greeting);
console.log(JsUser.greeting());

JsUser.greeting2 = function(){
    console.log(`Hello JS User, ${this.name}`);
}

console.log(JsUser.greeting2());