// Accessing nodes of DOM -->

// let start = document.getElementsByClassName("start")[0];
// let start = document.getElementById("fHeading");
// let start = document.getElementsByTagName("h1")[0];
// let start = document.querySelector("#fHeading");
// let start = document.querySelectorAll("h1")[0];
// console.log(start);

// Accessing neighbouring nodes -->
let node = document.getElementById("it-2");
console.log(node);

// siblings -->
console.log(node.previousSibling);
console.log(node.previousElementSibling);

console.log(node.nextSibling);
console.log(node.nextElementSibling);

// porent -->
console.log(node.parentElement);

// childs -->
let ul = document.getElementById("item-list");
console.log(ul);

console.log(ul.firstChild);
console.log(ul.firstElementChild);

console.log(ul.lastChild);
console.log(ul.lastElementChild);

console.log(ul.childNodes);
console.log(ul.children[2]);

// modify a node -->

let item2 = document.getElementById("it-2");

console.log(item2.innerHTML);
item2.innerHTML = "<a> hi </a>";

console.log(item2.outerHTML);
item2.outerHTML = "<a> hi </a>";

let it1 = document.getElementsByTagName("li")[0];
// it1.textContent = "hello"

console.log(it1.textContent); // code editor
console.log(it1.innerText);  // UI

// manipulating childs of an element -->

// append child ->
let newChild = document.createElement("li");
newChild.textContent = "new - item";

ul.appendChild(newChild);

// remove child -->
ul.removeChild(newChild);

// replace child -->
ul.replaceChild(newChild, it1);

// insert adjacent element -->
let newEle = document.createElement("p");
newEle.textContent = "hello ji";

// before begin ->
// ul.insertAdjacentElement("beforebegin", newEle);

// after begin ->
// ul.insertAdjacentElement("afterbegin", newEle);

// before end  ->
ul.insertAdjacentElement("beforeend", newEle);

// after end  ->
// ul.insertAdjacentElement("afterend", newEle);


// Attributes manipulation -->
let hdg = document.querySelector("h1");

// get all attributes ->
console.log(hdg.attributes);

// get a specific attribute -->
console.log(hdg.getAttribute("class"));

// set attribute ->
hdg.setAttribute("style", "display:block");

// has attribute -->
console.log(hdg.hasAttribute("class"));


// className and classList -->
hdg.className = "dark shadow";

// adding a specific class ->
hdg.classList.add("pink");

// removing a class ->
hdg.classList.remove("pink");

// toggling a class ->
hdg.classList.toggle("pink");
hdg.classList.toggle("pink");

// contains ->
console.log(hdg.classList.contains("pink"));
