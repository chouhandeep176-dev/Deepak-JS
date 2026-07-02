/* drop down menu exmaple */

function openCloseOption(event){
    let target = event.target;
    let option = target.nextElementSibling;

    option.style.display = option.style.display == "none"? "block": "none";
}

function closeOption(event){
    let target = event.target;
    let option = target.nextElementSibling;

    option.style.color = "red";
}

let menu = document.querySelectorAll(".menu");

for(let i =0; i<menu.length; i++)
    menu[i].addEventListener('click', openCloseOption);