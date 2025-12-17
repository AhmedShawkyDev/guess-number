"use strict";
let secretNumber = Math.trunc(Math.random() * 20) + 1;
let score = 20;
let highScore = 0;

// check Button
document.querySelector(".check").addEventListener("click", function () {
    // when number is correct
    const guess = Number(document.querySelector(".guess").value);
    if (!guess) {
        document.querySelector(".message").textContent = "No Number 🤷‍♂️";
    } else if (guess === secretNumber) {
        document.querySelector(".message").textContent = " Correct Number! 🎉";
        document.querySelector("body").style.backgroundColor = "#60b347";
        document.querySelector(".number").style.width = "30rem";
        document.querySelector(".number").textContent = secretNumber;
        if (score > highScore) {
            highScore = score;
            document.querySelector(".highscore").textContent = highScore;
        }
        // when number is to High
    } else if (guess > secretNumber) {
        if (score > 1) {
            document.querySelector(".message").textContent = "📈 Too High!";
        } else {
            document.querySelector(".message").textContent =
                " You lost the game! 💥";
            document.querySelector(".score").textContent = 0;
        }
        score--;
        // when number is to low
    } else if (guess < secretNumber) {
        document.querySelector(".message").textContent = "📉 Too Low!";
        score--;
    }
    document.querySelector(".score").textContent = score;
});

// Again Button
document.querySelector(".again").addEventListener("click", function () {
    score = 20;
    secretNumber = Math.trunc(Math.random() * 20) + 1;
    document.querySelector(".message").textContent = " Start guessing...";
    document.querySelector("body").style.backgroundColor = "#222";
    document.querySelector(".number").style.width = "15rem";
    document.querySelector(".number").textContent = "?";
    document.querySelector(".score").textContent = score;
    document.querySelector(".guess").value = "";
    document.querySelector(".highscore").textContent = highScore;
});
