/* Strings */

// Ways to create a string -->

// let str1 = "Deepak"; // using ""
// console.log(str1);

// let str2 = 'Deepak ji';
// console.log(str2);

// let str3 = `Deepak 
// Chouhan`;
// console.log(str3);

// String methods -->

let s = "Deepak";

// concatenation -->
console.log("concatenation : ", s.concat(" Chouhan"));

// converting string into uppercase -->
console.log("into uppercase : ", s.toUpperCase());

// converting string into Lowercase -->
console.log("into Lowercase : ", s.toLowerCase());

// get lenght of the string -->
console.log("Length : ", s.length); // A data member, not a method

// Find character at a index -->
console.log("character at '5' : ",s.charAt(5));

// get index of a character -->
console.log("Index of 'D' : ", s.indexOf("D"));

// fetch a substring from a string -->
console.log("Substring : ", s.substring(3, s.length));

// chech if a string starts with the given character -->
console.log("Does string starts with 'D': ", s.startsWith("D"));

// chech if a string ends with the given character -->
console.log("Does string ends with 'K': ", s.endsWith("k"));
