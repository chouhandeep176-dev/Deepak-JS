let nav = document.querySelector("nav");
nav.firstElementChild.style.backgroundColor = "cyan"

let row = document.querySelectorAll("tr")[1];
row.firstElementChild.style.color = "red"
row.lastElementChild.style.color = "green"

let arr = ["red", "green", "yellow", "pink"]

let li = Array.from(document.querySelectorAll("li"));
console.log(li)
for(let i=0; i<li.length; i++){
    let rand = Math.trunc(((Math.random()*10)%4));
    li[i].style.backgroundColor = arr[rand]
}




