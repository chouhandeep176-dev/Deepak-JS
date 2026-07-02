/* Event listner exmaple */

function changeBorderColor(event){

    let colors = ["red", "green", "yellow", "pink", "cyan"];
    let randomIdx = Math.trunc((Math.random() * 10))%4;

    btn.style.borderColor = colors[randomIdx];
    btn.style.color = colors[randomIdx];
}

let btn = document.querySelector(".btn");

btn.addEventListener('click', changeBorderColor);