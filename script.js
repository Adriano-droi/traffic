let red = document.querySelector(".red");//This grabs the red light div
let yellow = document.querySelector(".yellow");//This grabs the yellow light div
let green = document.querySelector(".green");//This grabs the green light div

let startBtn = document.getElementById("start");//grabs the start button to make it responsive

startBtn.addEventListener("click", startTraffic);//this makes the bbutton responsive since it listening


function startTraffic(){

red.classList.add("active");//changes the color to red in css

setTimeout(() => {

red.classList.remove("active");//turns the colour off
yellow.classList.add("active");//yellow color goes on

},3000);//set a timer of 3000 milliseconds before a change of colour to the next

setTimeout(() => {

yellow.classList.remove("active");//the cycle repeats itself
green.classList.add("active");

},6000);

setTimeout(() => {

green.classList.remove("active");
startTraffic();

},9000);

}