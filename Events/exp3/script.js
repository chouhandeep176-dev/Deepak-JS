

function changeState(event){
    event.target.classList.toggle("changedState");
}

let box = document.querySelector(".box");
box.addEventListener('click', changeState)
// box.addEventListener('mouseout', changeState)