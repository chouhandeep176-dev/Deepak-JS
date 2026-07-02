// "class list" and "class name" property -->

let paragraph = document.getElementsByTagName("p");

let para_0 = paragraph[0];
para_0.className = "lightMode";

let para_1 = paragraph[1];
para_1.className = "darkMode";

let para_2 = paragraph[2];
// para_2.className = "warmMode";

// different way to change the class name -->
para_2.setAttribute("class", "warmMode");

// class list -->
let para_3 = paragraph[3];

// add "lightMode" class in the class list of p[3] -->
para_3.classList.add("darkMode");

// remove "borderStyle" class in the class list of p[3] -->
para_3.classList.remove("borderStyle");

// toggle "paddingStyle" class in the class list of p[3] -->
para_3.classList.toggle("paddingStyle");

para_3.classList.toggle("paddingStyle"); 

para_3.classList.toggle("paddingStyle");

// check for a particular class in an element -->
console.log(para_3.classList.contains("xyz"));




