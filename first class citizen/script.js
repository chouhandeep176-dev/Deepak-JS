
/* Functions as First class citizen */


// 1) Assignining funciton to variable -->

let helloWorld = function(){
    console.log("Hello World !");
}

helloWorld();


// 2) Passing a function to another function -->

function greet(){
    console.log("good Morning ");
}

function greetUser(user, greet){
    greet();
    console.log(user);
}

greetUser("Deepak", greet);


// 3) Returning a function -->

function percentageOfMarks(marks){

    let marksTotal = marks.reduce((acc, curr) => {return acc+curr}, 0);

    return function(total){
        return marksTotal/total * 100;
    }

}

let perc = percentageOfMarks([8, 8, 9, 7.5, 6]);
let ans = perc(50);

console.log("Percentage of marks is " + ans + "%");


// 4) Functions in Data Structure -->

let list = [
    function(a, b){return a+b;}, // addition
    function(a, b){return a-b;}, // Subtraction
    function(a, b){return a*b;}, // Multiplication
];

let add = list[0];
console.log("Addition is", add(2, 4));


// 5) Function as Property of Object -->

let human = {
    age: 19, 
    ht: 5.9, 
    greet: function(){
        console.log("Hello Bhai Kya haal Chaal");
    }
};

let str = human.greet();
console.log(str);

