
// Date object -->

let date = new Date();

// getting date and time -->
console.log(date.getDate());

console.log(date.getDay());

console.log(date.getFullYear());

console.log(date.getMonth());


// setting date ans time -->
let DOB = new Date("1 february 2006 10:14");

console.log(DOB.toDateString());

DOB.setDate(5);
DOB.setFullYear(2007);
DOB.setMonth(2);
DOB.setHours(18);

console.log(DOB.toDateString());


