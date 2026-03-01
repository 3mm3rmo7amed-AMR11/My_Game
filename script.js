let levelSelect = document.getElementById("level");
let gameBox = document.getElementById("gameBox");
let maxNumber = Number(levelSelect.value); 
let randomNumber, attempts, time, score = 0, timer;

const input = document.getElementById("guessInput");
const message = document.getElementById("message");
const attemptsText = document.getElementById("attempts");
const timeText = document.getElementById("time");
const scoreText = document.getElementById("score");
const checkBtn = document.getElementById("checkBtn");
const rangeText = document.getElementById("rangeText");

startNewGame();

checkBtn.addEventListener("click", checkGuess);
input.addEventListener("keydown", (e) => { if (e.key === "Enter") checkGuess(); });
document.getElementById("resetBtn").addEventListener("click", startNewGame);

document.getElementById("modeBtn").addEventListener("click", () => {
  gameBox.classList.remove("win-effect");
  document.body.classList.toggle("dark");
  document.body.classList.toggle("light");
});

levelSelect.addEventListener("change", function() {
  maxNumber = Number(this.value);
  rangeText.textContent = `Guess a number between 1 and ${maxNumber}`;
  startNewGame();
});

function startNewGame() {
  gameBox.classList.remove("win-effect"); // إزالة الإضاءة عند البدء
  randomNumber = Math.floor(Math.random() * maxNumber) + 1;
  console.log("Secret Number:", randomNumber); 
  
  attempts = 0;
  time = 0;
  input.value = "";
  input.disabled = false;
  checkBtn.disabled = false;
  message.textContent = "New Game Started!";
  message.style.color = "gray";
  attemptsText.textContent = "Attempts: 0";
  
  startTimer();
  input.focus();
}

function checkGuess() {
  let userGuess = Number(input.value);

  if (input.value === "" || userGuess < 1 || userGuess > maxNumber) {
    message.textContent = `Enter a number (1-${maxNumber})`;
    message.style.color = "red";
    return;
  }

  attempts++;
  attemptsText.textContent = `Attempts: ${attempts}`;

  if (userGuess === randomNumber) {
    message.textContent = "Correct! 🎉 YOU WIN!";
    message.style.color = "#2ecc71";
    document.getElementById("winSound").play();
    
    gameBox.classList.add("win-effect"); // تشغيل الإضاءة حول المربع فقط
    
    let points = Math.max(10, 100 - (attempts * 5) - Math.floor(time / 2));
    score += points;
    scoreText.textContent = `Score: ${score}`;
    
    stopTimer();
    input.disabled = true;
    checkBtn.disabled = true;
  } else {
    document.getElementById("loseSound").play();
    message.textContent = userGuess > randomNumber ? "Too High ⬆" : "Too Low ⬇";
    message.style.color = userGuess > randomNumber ? "orange" : "blue";
    input.value = "";
    input.focus();
  }
}

function startTimer() {
  clearInterval(timer);
  timer = setInterval(() => {
    time++;
    timeText.textContent = `Time: ${time}s`;
  }, 1000);
}

function stopTimer() { clearInterval(timer); }
// ميكانيكا المنيو الجانبية
const menuBtn = document.getElementById("menuBtn");
const sideMenu = document.getElementById("sideMenu");
const closeMenu = document.getElementById("closeMenu");
const overlay = document.getElementById("overlay");

menuBtn.addEventListener("click", () => {
  sideMenu.classList.add("active");
  overlay.classList.add("active");
});

function hideMenu() {
  sideMenu.classList.remove("active");
  overlay.classList.remove("active");
}

closeMenu.addEventListener("click", hideMenu);
overlay.addEventListener("click", hideMenu);