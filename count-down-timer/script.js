// getting all required elements

const countDown = document.getElementById("countDown");

const daysElement = document.getElementById("days");
const hoursElement = document.getElementById("hours");
const minutesElement = document.getElementById("minutes");
const secondsElement = document.getElementById("seconds");

const inputHours = document.getElementById("inputHours");
const inputMinutes = document.getElementById("inputMinutes");
const inputSecond = document.getElementById("inputSecond");

const startBtn = document.getElementById("startBtn");

//variable CountdownInterval
let countDownInterval;

//function start timer
function startTimer() {
    //get input values from user
    let hoursValue = parseInt(inputHours.value) || 0;
    let minutesValue = parseInt(inputMinutes.value) || 0;
    let secondsValue = parseInt(inputSecond.value) || 0;

    //convert the total time to seconds
    let totalSeconds = hoursValue * 3600 + minutesValue * 60 + secondsValue;

    //if no input times is input, stop the function
    if (totalSeconds <= 0) {
        alert("Please enter a valid time");
        return;
    }

    // clear the  input values
    inputHours.value = "";
    inputMinutes.value = "";
    inputSecond.value = "";


    //function to update  the time display second
    countDownInterval = setInterval(() => {
       //calculate the remaining time
       const days = Math.floor(totalSeconds / 86400);
       const hours = Math.floor((totalSeconds % 86400) / 3600);
       const minutes = Math.floor((totalSeconds % 3600) / 60);
       const seconds = totalSeconds % 60; 


       //update the time display
       daysElement.textContent = days.toString().padStart(2, "0");
       hoursElement.textContent = hours.toString().padStart(2, "0");
       minutesElement.textContent = minutes.toString().padStart(2, "0");
       secondsElement.textContent = seconds.toString().padStart(2, "0");

       //decrease the total seconds
       totalSeconds--; 

       //stop the timer if total seconds is 0
       if (totalSeconds <= 0) {
           clearInterval(countDownInterval);
           alert("Time's up!");
       }
    }, 1000 //miliseconds
);
}

//add event listener to start button
startBtn.addEventListener("click", () => {
    clearInterval(countDownInterval);
    startTimer();
});



console.log(countDown);
console.log(days);
console.log(hours);
console.log(minutes);
console.log(seconds);

console.log(inputSecond);
console.log(inputMinutes);
console.log(inputHours);

console.log(startBtn);