/* Array methods */

let a = [1, true, 'Deepak', undefined, 66.9];

// 1) push() method : 
a.push(null);
console.log(a);

// 2) pop() method : 
a.pop();
console.log(a);

// unshift() : 
a.unshift('hi');
console.log(a);

// 3) shift() method :
a.shift();
console.log(a);

// 4) slice() method : 
let b = a.slice(2, 4);
console.log('Sliced part : ', b);

// 5) splice() method : 
a.splice(2, 4, 'removed');
console.log(a);

// a.splice(2, 3, 'added');
// console.log(a);

// a.splice(1, 2, 'inerted');
// console.log(a);

// 6) indexOf() method : 
console.log("Indedx of \"true\" is ", a.indexOf(true))
