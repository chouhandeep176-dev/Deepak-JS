//  rock papper scizor 

let user_input = prompt("enter 'rock' 'papper' or 'scisscor' ");
let arr = ["rock", "papper", "scissor"];
let computer_input = arr[Math.trunc(((Math.random()*10)%3))];

console.log("computer_input : ", computer_input)

if((user_input == "rock" && computer_input == "scissor") ||
   (user_input == "papper" && computer_input == "rock") ||
   (user_input == "scissor" && computer_input == "papper"))
    alert("You won")
else if((user_input == computer_input))
    alert("Tie")
else
    alert("I won")


