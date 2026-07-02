// Manipulating DOM elements -->


// styling the elements using a loop -->
let list = document.querySelectorAll("li");

for(let i=0; i<list.length; i++){
    list[i].style.color = "green";
}

// applying inline css on "p" tag -->
let para = document.getElementsByTagName("p");

console.log(para);
para[0].style.color = "yellow";

//appending the new element -->
 const ul = document.querySelector("#list");

 // creating new list item -->
 const newListItem = document.createElement("li");

 ul.append(newListItem);

 newListItem.innerHTML = "item-5";
//  newListItem.setAttribute("class", "listItems")
 newListItem.style.color = "green";

 

 let prevUl = ul.outerHTML;

 let element = document.createElement('h1');
 element.innerHTML = "hi guys";

 // creating a new element -->
 let newHeading = document.createElement("h1");
 newHeading.innerHTML = "hi guys";

let HT = document.querySelector("html");
HT.appendChild(newHeading);
 console.log(HT.innerHTML);

// set attributes -->
 newHeading.setAttribute("class", "listItems")

newHeading.style.marginLeft = "3rem";

// remove attribute -->
let secondListItem = document.querySelector("#list-item-2");
secondListItem.removeAttribute("class");

// classlist property -->

let lists = document.querySelector("li");
lists.classList.add("listItems");
 