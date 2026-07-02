/* Console object */

// log() method -->
console.log("hey, I am log");

// assert() method -->
let val = null;
console.assert(val != "string", "Do not proceed further!");

// clear() method-->
console.clear();

// warn() method -->
console.warn("This site contains horrer movies !");

// error() method -->
console.error("U should enter ur data!");

// info() method -->
console.info("this site contains a lot of movies ");

// table() method -->
let arrOfObject = [
    {name: "Deepak", age: 19, weight: "86kg", height: "5.8"}, 
    {name: "Arun", age: 20, weight: "55kg", height: "6.1"}, 
    {name: "Om", age: 17, weight: "40kg", height: "5.6"}, 
    {name: "Vansh", age: 15, weight: "60kg", height: "5.11"}
];
console.table(arrOfObject);

// time() and timeEnd() method -->
console.time();

// for(let i=0; i<11; i++) // this will take some time 
//     console.log(i);

console.timeEnd();