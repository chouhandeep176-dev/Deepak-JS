function runClock(){

    let time = new Date; 
    let hr = (time.getHours() % 12);
    hr = (hr == "0")? "12": hr;
    hr = (hr <= 9)? ("0" + hr): hr;

    let min = (time.getMinutes() <= 9)? ("0" + time.getMinutes()): time.getMinutes();
    let sec = (time.getUTCSeconds() <= 9)? ("0" + time.getUTCSeconds()): time.getUTCSeconds();

    let currTime = document.querySelector(".actual-time");

    currTime.innerHTML = `${hr} : ${min} : ${sec}`;
}

function setDay() {

    let time = new Date;
    let dayIdx = time.getDay();

    let day = document.querySelector(".days-list").children[dayIdx];
    day.className = "days";
    day.style.color = "rgb(79, 90, 232)"
}

function setAmOrPm(){
    let time = new Date; 
    let hr = time.getHours();
    document.querySelector(".am-pm").textContent = (hr >= 1 && hr <12)? "am" : "pm";
}

setInterval(runClock, 1000);
setInterval(setAmOrPm, 1000);
setInterval(setDay, 1000);