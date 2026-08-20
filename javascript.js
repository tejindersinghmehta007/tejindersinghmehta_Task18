const heading = document.getElementById("greeting");
const input = document.getElementById("nameInput");
const button = document.getElementById("greetButton");

button.addEventListener("click", function () {
    heading.innerText = "Hello, " + input.value;
});

const boxes = document.querySelectorAll(".box");

boxes.forEach(function (box) {
    box.addEventListener("click", function () {
        box.style.backgroundColor = box.innerText;
    });
});