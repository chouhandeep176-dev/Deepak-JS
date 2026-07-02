/* Important "Array" methods */

// 1) map(callback) method : 
let arr = [10, 20, 30, 40, 50];
let brr = arr.map( (element, index) => {
    return element * index;
} );
console.log(arr);
console.log(brr);

// 2) filter(callback) method :
// exmaple 1:
let a = [13, 29, 22, 14, 4, 133];

let b = a.filter( (element) => {
    for(let i=2; i<element; i++){
        if(element % i == 0)
            return false;

    return true;
    }
} );
console.log('numbers : ', a);
console.log('Prime numbers : ', b);

// exmaple 2 : 
let a1 = [1, 2, 3, 4, 5, 6, 7, 8, 9];
let a2 = a1.filter( (element) => {
    return element & 1 ? false : true;
} );
console.log('all numbers : ', a1);
console.log('Even numbers : ', a2);

// 3) reduce() method -->

// example 1 : 
let array = [1, 2, 3, 4];
let factorial = array.reduce( (prev, curr) => {
    return prev * curr;
} );
console.log('factorial of 5 is : ' , factorial);

// exmaple 2 : 
let prices = [10, 50, 30, 10];
let sum = prices.reduce( (prev, curr) => {
    return prev + curr;
} );
console.log('Sum of prices is : ', sum);