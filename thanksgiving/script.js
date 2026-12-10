// 1. Grab the HTML elements by their ID
const button = document.getElementById("actionBtn");
const output = document.getElementById("outputText");

// 2. Listen for a click event
button.addEventListener("click", function () {
  output.textContent = "You clicked the button!";
});