let secret = Math.floor(Math.random() * 100) + 1;
let attempts = 0;

const guessInput = document.getElementById("guessInput");
const guessButton = document.getElementById("guessButton");
const feedback = document.getElementById("feedback");
const attemptsDisplay = document.getElementById("attempts");
const playAgainButton = document.getElementById("playAgainButton");

guessButton.addEventListener("click", () => {
  const guess = Number(guessInput.value);
  if (!guess || guess < 1 || guess > 100) {
    feedback.textContent = "⚠️ Please enter a number between 1 and 100.";
    return;
  }

  attempts++;

  if (guess < secret) {
    feedback.textContent = "📉 Too low! Try again.";
  } else if (guess > secret) {
    feedback.textContent = "📈 Too high! Try again.";
  } else {
    feedback.textContent = `🎉 Correct! You found it in ${attempts} attempts.`;
    guessButton.disabled = true;
    playAgainButton.style.display = "inline-block";
  }

  attemptsDisplay.textContent = `Attempts: ${attempts}`;
  guessInput.value = "";
  guessInput.focus();
});

playAgainButton.addEventListener("click", () => {
  secret = Math.floor(Math.random() * 100) + 1;
  attempts = 0;
  feedback.textContent = "";
  attemptsDisplay.textContent = "";
  guessInput.value = "";
  guessButton.disabled = false;
  playAgainButton.style.display = "none";
});
