
// Array -->

// creating array --> 
let arr = [1, true, "deepak", 4.6, false];


// push(value) method --> 
arr.push("hello");
console.log(arr);

// pop() method -->
arr.pop();
console.log(arr);

// shift() method -->
arr.shift();
console.log(arr);

// unshift(value) method -->
arr.unshift("start");
console.log(arr);

// slice(startIdx, EndIdx) method -->
let slicedPart = arr.slice(2, 4);
console.log(slicedPart);

// splice(startIndex, sizeFromThatIndex, whatToInsert) method -->
arr.splice(2, 2, "newElement");
console.log(arr);

// sort(compareFunction) method -->
let num = [100, 40, 2, 1, 90, 2000];
num.sort((a, b) => {
    return ;a-b
});

console.log(num);

// find(logic) --> 
let array = [1, 3, 5, 7, 8, 13];
let value = array.find((val) =>{
    return val % 2 === 0;
});

console.log(value);