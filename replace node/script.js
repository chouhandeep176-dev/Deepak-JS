// replace node in a dom

let lastItem = document.querySelector("#un-list").lastElementChild;

let newItem = document.createElement("li");
newItem.innerHTML = "replaced item"
newItem.className = "list-item";

// 1st way -->
// lastItem.replaceWith(newItem)

// 2nd way -->
let list = document.querySelector("#un-list");
list.replaceChild(newItem, list.firstElementChild);


// remove node -->
list.removeChild(list.firstElementChild);