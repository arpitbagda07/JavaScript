const accountId = 144553
let accountEmail = "arpit@example.com"
var accountPassword = "12345"
accountCity = "Jaipur"
let accountState;

// accountId = 2 // Not allowed because accountId is a constant variable


accountEmail = "hc@example.com"
accountPassword = "123456"
accountCity = "Delhi"


/*
var is not used in modern JavaScript because it has some issues. It is function scoped and can be redeclared and updated. It can also be hoisted to the top of the function or global scope, which can lead to unexpected behavior.
*/

console.log(accountId);

console.table([accountId, accountEmail, accountPassword, accountCity, accountState]);