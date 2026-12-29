// Find the button and the message paragraph by their IDs
const button = document.getElementById("myButton");
const message = document.getElementById("message");

let clicks = 0;

// Listen for a click on the button
button.addEventListener("click", function () {
  clicks++;
  message.textContent = "Awesome! You clicked the button " + clicks + " time(s).";
});