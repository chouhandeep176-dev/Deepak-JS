/* Functions : First class citizens */

// assigning funstion to a variable -->

let avg = function (arr){
    let size = arr.length;
    let sum = arr.reduce( (prev, curr) => { return prev + curr; } );

    return sum/size;
}

let marks = [82, 80, 84, 89, 81];
console.log(avg(marks));

// passing funtion to an another function -->
function greetMe(greetings, Name){
    greetings();
    console.log(', ', Name);
}

function greetings(){
    console.log('Good morning');
}

greetMe(greetings, 'Deepak');

// returning funtion -->
function divide(a, b){
    let ans = a/b;

    return (wantCiel) => {
        if(wantCiel)
            return Math.floor(ans) + 1;

        return Math.floor(ans);
    } 
}

let division = divide(5, 3);
console.log(division(false));

// creating array of funtions --> 

let arr = [
    (a, b) => { return a+b; }, // 0 index 
    (a, b) => { return a-b; }, // 1 index 
    (a, b) => { return a*b; }, // 2 index 
    (a, b) => { return a/b; }, // 3 index 
    (a, b) => { return a**b; } // 4 index 
];

let add = arr[0](10, 5);
console.log( 'Addition : ', add)

let sub = arr[1](10, 5);
console.log( 'Subtraction : ', sub)

let mul = arr[2](10, 5);
console.log( 'Multiplication : ', mul)

let div = arr[3](10, 5);
console.log( 'Division : ', div)

// funciton as a property of an object -->

let deepak = {
    age: 18, 
    height: 5.8, 
    weight: 85, 
    greet: (Name) => { console.log('Hello', Name, '!', 'ki haal chaal') }
}

console.log('Age of deepak is', deepak.age);

deepak.greet('Aryan');

