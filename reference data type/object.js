
// Object -->

// create object -->
let obj = {
    name: "Deepak", 
    age: 19,
    height: 5.7, 
    weight: 86
};

// access object elements -->
console.log(obj["age"]); // use quotes
console.log(obj.age);

// update the values -->
obj.age = 18;
// console.log(obj);

// shallow coly of the object -->
let obj2 = obj; 
console.log(obj);

obj.name = "David";

console.log(obj2);

// deep copy -->
function deepCopy(obj){

    let copiedObj = {};

    // for in-loop -->
    for(let key in obj){
        copiedObj[key] = obj[key];
    }

    return copiedObj;
}

let originalObj = {

    good: "bad", 
    bye: "hi",
    night: "day",
    white: "black"

}

let copiedObj = deepCopy(originalObj);

console.log();
console.log(originalObj);
console.log(copiedObj);

originalObj.white = "cloud";

console.log();
console.log(originalObj);
console.log(copiedObj);

