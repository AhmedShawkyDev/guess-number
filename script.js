"use strict";
const secretNumber = Math.trunc(Math.random() * 20) + 1;
let score = 20;

document.querySelector(".score").textContent = score;

document.querySelector(".check").addEventListener("click", function () {
    const guess = Number(document.querySelector(".guess").value);
    if (!guess) {
        document.querySelector(".message").textContent = "No Number 🤷‍♂️";
    } else if (guess === secretNumber) {
        document.querySelector(".message").textContent = " Correct Number! 🎉";
        document.querySelector("body").style.backgroundColor = "#60b347";
        document.querySelector(".number").style.width = "30rem";
        document.querySelector(".number").textContent = secretNumber;
    } else if (guess > secretNumber) {
        if (score > 1) {
            document.querySelector(".message").textContent = "📈 Too High!";
        } else {
            document.querySelector(".message").textContent =
                " You lost the game! 💥";
            document.querySelector(".score").textContent = 0;
        }
        score--;
    } else if (guess < secretNumber) {
        document.querySelector(".message").textContent = "📉 Too Low!";
    }
    score--;

    document.querySelector(".score").textContent = score;
});
