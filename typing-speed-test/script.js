// Ambil element HTML
const textToTypeElement = document.getElementById("text-to-type");
const textToType = textToTypeElement.innerHTML.split(" ");
const userInput = document.getElementById("user-input");
const startButton = document.getElementById("start");
const resultElement = document.getElementById("result");
const timerElement = document.querySelector("#timer span");
const wordsPerMinuteElement = document.querySelector("#words-per-minute span");

// Variabel waktu
let startTime;
let timerInterval;

// Fungsi mulai tes
function startTest() {
  startTime = new Date();
  userInput.value = "";
  userInput.focus();
  clearInterval(timerInterval); // reset kalau tes diulang
  timerInterval = setInterval(updateTimer, 1000);

  // Tampilkan kata per span
  textToTypeElement.innerHTML = textToType
    .map((word) => `<span>${word}</span>`)
    .join(" ");
}

// Update timer
function updateTimer() {
  const currentTime = new Date();
  const elapsedTime = Math.floor((currentTime - startTime) / 1000);
  timerElement.textContent = elapsedTime;
}

// Hitung WPM
function calculateWPM() {
  const wordsTyped = userInput.value.trim().split(/\s+/).length;
  const currentTime = new Date();
  const elapsedTime = Math.floor((currentTime - startTime) / 1000);
  const minute = elapsedTime / 60;
  const wpm = Math.floor(wordsTyped / minute) || 0;
  wordsPerMinuteElement.textContent = wpm;
}

// Cek kata benar/salah
function checkInput() {
  const typedText = userInput.value.trim().split(" ");
  const spans = textToTypeElement.querySelectorAll("span");

  spans.forEach((span) => {
    span.classList.remove("correct", "incorrect"); // reset dulu
  });

  typedText.forEach((word, index) => {
    if (spans[index]) {
      if (word === spans[index].innerHTML) {
        spans[index].classList.add("correct");
      } else {
        spans[index].classList.add("incorrect");
      }
    }
  });

  calculateWPM();
}

// Event listener
startButton.addEventListener("click", startTest);
userInput.addEventListener("input", checkInput);
