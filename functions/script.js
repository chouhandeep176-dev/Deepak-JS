/* Funtions in javascript */

// Traditional syntax -->
function add(a, b){
  return a + b;
}

let addition = add(5, 2);
console.log("Addition is : ", addition);

// Funtion expression -->
let addStr = function (str1, str2){
    return str1 + " " + str2;

    // unreachable line of codes -->
    console.log("Unreachable line of codes ");
}

let fullName = addStr("\"Deepak", "Chouhan\"");
console.log("My full name is", fullName);

// Arrow function -->
let expo = (a, b) => {
    return a**b;
}

let exponential = expo(2, 3);
console.log("2^3 :", exponential);