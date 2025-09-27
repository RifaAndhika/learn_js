const quizData = [
  {
    question: "Apa ibukota Indonesia?",
    options: ["Bandung", "Jakarta", "Surabaya", "Medan"],
    answer: "Jakarta"
  },
  {
    question: "2 + 5 = ?",
    options: ["5", "7", "10", "25"],
    answer: "7"
  },
  {
    question: "Siapa penemu lampu pijar?",
    options: ["Albert Einstein", "Thomas Edison", "Isaac Newton", "Nikola Tesla"],
    answer: "Thomas Edison"
  }
];

const questionEl = document.getElementById("question");
const optionsEl = document.getElementById("options");
const nextBtn = document.getElementById("next-btn");
const resultEl = document.getElementById("result");

let currentQuestion = 0;
let score = 0;

function loadQuestion() {
  const currentQuiz = quizData[currentQuestion];
  questionEl.textContent = currentQuiz.question;
  optionsEl.innerHTML = "";

  currentQuiz.options.forEach(option => {
    const button = document.createElement("button");
    button.textContent = option;
    button.classList.add("option-btn");
    button.addEventListener("click", () => selectAnswer(button, currentQuiz.answer));
    optionsEl.appendChild(button);
  });
}

function selectAnswer(selectedBtn, correctAnswer) {
  const allBtns = document.querySelectorAll(".option-btn");
  allBtns.forEach(btn => btn.disabled = true);

  if (selectedBtn.textContent === correctAnswer) {
    selectedBtn.classList.add("correct");
    score++;
  } else {
    selectedBtn.classList.add("wrong");
    allBtns.forEach(btn => {
      if (btn.textContent === correctAnswer) {
        btn.classList.add("correct");
      }
    });
  }

  nextBtn.style.display = "block";
}

function showResult() {
  document.getElementById("quiz").classList.add("hidden");
  resultEl.classList.remove("hidden");
  resultEl.textContent = `Skor kamu: ${score} / ${quizData.length}`;
}

nextBtn.addEventListener("click", () => {
  currentQuestion++;
  if (currentQuestion < quizData.length) {
    loadQuestion();
    nextBtn.style.display = "none";
  } else {
    showResult();
  }
});

loadQuestion();
