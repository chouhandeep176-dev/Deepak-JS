/* Objects */

// creating a object -->
let obj1 = {
    Name : 'Deepak', 
    age : 19,
    height : 5.8
};
console.log('Object 1 : ', obj1)

// Arrays in objects -->
let obj2 = {
    occupation : 'Student',
    skills : ['HTML', 'CSS', 'JS', 'C++']
}
// console.log('Object 2 : ', obj2)

// Shallow copy --> 
let obj3 = obj2;
obj3.occupation = 'Engineer';
obj3.skills.push('C');

console.log('Object 2 : ', obj2)
console.log('Object 3 : ', obj3)

// nested objects -->
let obj4 = {
    Names : ['Deepak', 'Arun', 'OM'],
    greet : 'hi',
    // object inside object -->
    nestedObj : {
        color : 'red',
        food  : 'roti',
        // object inside nested object -->
        nestedObj2 : {
            id : '286t5e',
            pass : 'geydsvu'
        }
    }
}
console.log('Nested object : ', obj4);

