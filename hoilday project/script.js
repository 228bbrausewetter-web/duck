
let snowContainer = document.getElementById("snowContainer");
let snowButton = document.getElementById("snowButton");

function makeSnow() {
    let snow = document.createElement("div");

    snow.classList.add("snowflake");
    snow.innerHTML = "❄";

    snow.style.left = Math.random() * 100 + "vw";
    snow.style.fontSize = Math.random() * 20 + 10 + "px";
    snow.style.animationDuration = Math.random() * 3 + 3 + "s";

    snowContainer.appendChild(snow);

    snow.addEventListener("animationend", function() {
        snow.remove();
    });
}

// Normal snowfall
setInterval(makeSnow, 200);

// Button creates extra snow
snowButton.addEventListener("click", function() {
    for (let i = 0; i < 40; i++) {
        setTimeout(makeSnow, i * 50);
    }
});
