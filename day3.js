//Tonnage Validation
let procurementTonnage = 850;
let maxTonnage = 1000;

let tonnageStatus = procurementTonnage >= maxTonnage;
console.log(tonnageStatus);

//Strictness Check
let costStr = "5000";
let costNum = 5000;

let isCostStrictEqual = costStr === costNum;
console.log(isCostStrictEqual);

//Strick comparison(===) is safer for KGL because it checks both value and type, preventing unexpected type coercion issues.

//Complex Validation
let dealerName = "Mo";
let costUgx = 10000;
let isValid = dealerName.length >= 2 && costUgx >= 15000;
console.log(isValid);

//Date Logging
let today = new Date();
let day = today.getDate();
let month = today.getMonth() + 1;
let year = today.getFullYear();
console.log(`Sale on: ${day}/${month}/${year}`);