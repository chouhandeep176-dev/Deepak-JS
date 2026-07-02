// create child -->

let newListItem = document.createElement("li");
newListItem.innerHTML = "<a>new item</a>";
newListItem.className = "list-item";

let ul = document.querySelector("ul");

ul.appendChild(newListItem);

console.log(newListItem)