/* accessing parents in a DOM */

let listItem = document.querySelector(".list-items");
// console.log(listItem);

let listItemAll = document.querySelectorAll(".un-list");
let listItem2 = listItemAll[1];
// console.log(listItem2.parentNode);

// prentNode() method -->
console.log(listItem.parentNode.style.backgroundColor = 'grey')

// parentElement() method -->
console.log(listItem.parentElement.style.backgroundColor = "#2D2D2D")