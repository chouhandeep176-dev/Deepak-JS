
// Reduce(logic, acc_value_initially) method -->
let arr = [1, 2, 3, 4, 5];

let sum = arr.reduce((acc, curr)=>{
    return acc += curr;
}, 0);

console.log(sum);


// map(logic) method --> 
let nums = [1, 2, 3, 4, 5];

let sqr = nums.map((val) => {
    return val**2; 
});

console.log(sqr);


// filter(logic) method -->

let items = [1, 4.5, "deepak", true, "hello", false, "chouahn"];

let words = items.filter((val) =>{
    return typeof(val) === "string";
});

console.log(words);
