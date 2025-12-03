//1. Tonnage Validation

let procurementTonnage = 1200;
let meetsRequirement = procurementTonnage >= 1000;
console.log(meetsRequirement); // true


//2. Strictness Check
let costStr = "5000";
let costNum = 5000;

// Loose equality
console.log(costStr == costNum);  

// Strict equality
console.log(costStr === costNum); 



//3. Complex Validation
let dealerName = "Jaques";
let costUgx = 15000;

let isValid = dealerName.length >= 2 && costUgx >= 10000;

console.log(isValid); // true

//4. Date Logging
let today = new Date();

let day = today.getDate();
let month = today.getMonth() + 1; // Months start from 0
let year = today.getFullYear();

let receiptDate = `Sale on: ${day}/${month}/${year}`;

console.log(receiptDate);
