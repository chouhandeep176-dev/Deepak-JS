/* accessing sibling nodes in a DOM */

let listItemAll = document.querySelectorAll(".un-list");
let item = listItemAll[1].childNodes[5];
item.style.color = "black";

// previous sibling -->
console.log(item.previousSibling)

// previous element sibling -->
console.log(item.previousElementSibling.style.color = "blue")

// next sibling -->
console.log(item.nextSibling);

// next element sibling -->
console.log(item.nextElementSibling.style.color = "green");