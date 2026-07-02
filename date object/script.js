/* Date object */

// Different ways to initialize date object -->

// 1. passing string -->
let myDate = new Date("february 2006 1 10:15");
console.log(myDate);

// 2. passing numbers -->
let myDate2 = new Date(2006, 1, 1, 10, 15);
console.log(myDate2);

// 3. passing miliseconds -->
let myDate3 = new Date(1430082000000);
console.log(myDate3);

// 4. using other Date object -->
let myDate4 = new Date(myDate3);
console.log(myDate4);


// get values from Date object -->
let newDate = new Date("august 4 2007 09:15");

let yr = newDate.getFullYear();
console.log(`Year of newDate is : ${yr} `);

let mth = newDate.getMonth();
console.log(`Month of newDate is : ${mth} `);


// set values -->
newDate.setFullYear = 2006;
console.log(`Updated year of newDate is : ${newDate.getFullYear()}`);

newDate.setMonth = 3;
console.log(`Updated month of newDate is : ${newDate.getMonth()}`);

