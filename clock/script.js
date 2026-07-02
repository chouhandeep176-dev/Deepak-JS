function updateClock(){
    
    let container = document.querySelector(".container");
    let hr = container.firstElementChild.firstElementChild;
    let min = container.lastElementChild.firstElementChild;

    let newHr = document.createElement("p");
    let newMin = document.createElement("p");

    let time = new Date;
    let currHour = time.getHours()%12; // get current hour 
    let currMin = time.getMinutes(); // get current minutes 

    newHr.innerText = (currHour <= 9)? '0' + currHour : currHour;
    newMin.innerText = (currMin <= 9)? '0' + currMin : currMin;

    hr.replaceWith(newHr);
    min.replaceWith(newMin);

}

setInterval(updateClock, 1000);


