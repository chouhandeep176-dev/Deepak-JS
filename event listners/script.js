// event listner -->

// syntax :
// <evt_target>.addEventListner(<evt_type>, <evt_lister_function>)
// <evt_target>.addEventListner(<evt_type>, <evt_lister_function>, true) <- for capturing phase

let idx = 0;
colorList = ["green", "pink", "orange", "white"];

let item_1 = document.querySelector("li");

item_1.addEventListener(
  "click",
  (evt) => {
    item_1.style.color = colorList[idx];
    idx = (idx + 1) % colorList.length;
  },
  true
);

// adding a script dynamically using "DOMcontentLoaded" -->
document.addEventListener("DOMContentLoaded", (evt) => {
  let script = document.createElement("script");
  script.setAttribute("src", "newScript.js");

  console.log(script.outerHTML);

  document.querySelector("body").insertAdjacentElement("beforeend", script);
});

console.log(document.querySelector("html").innerHTML)