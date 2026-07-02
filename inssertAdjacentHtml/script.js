/* insertAdjacentHTML/Element/Text */

let ul = document.querySelector(".list-of-fruits-container").lastElementChild;

// add node after beginning of ul -->
ul.insertAdjacentHTML("afterbegin", "<li>item</li>");

// add node before beginning of ul -->
ul.insertAdjacentHTML("beforebegin", "<h3 class='fruit-list'>healthy fruits</h3>")

// add node before ending of ul -->
ul.insertAdjacentHTML("beforeend", "<a title href='#go'> go </a>");

// add node after ending of ul -->
ul.insertAdjacentHTML("afterend", "<li>hello i am here</li>")
