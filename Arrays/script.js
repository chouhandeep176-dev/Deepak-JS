/* Arrays */

// Array inisialisation (Using array litral) -->

let arr = [1, 'deepak', true, 6.5];
console.log(arr)

// Array inisiliation (Using Array constructor) -->

let brr = new Array(1, 'chouhan', true, 7.3);
console.log(brr);

// funtion as array element -->
let greet = (Name) => {
    return "hello "+ Name + ", how are you";
}

let crr = [1, 2, greet, true];
console.log(crr);

console.log(crr[2]("Deepak"));
console.log(crr[2]("Arun"));

// Object as an array element -->
let obj = {
    UserName : "Arun", 
    PAssword : 12345
}

let drr = [1, 2, obj];
console.log(drr);
