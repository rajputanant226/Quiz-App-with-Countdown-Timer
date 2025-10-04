const quizData = [
  {
    question: "Which language runs in a web browser?",
    options: ["Java", "C", "Python", "JavaScript"],
    answer: "JavaScript"
  },
  {
    question: "What does CSS stand for?",
    options: ["Central Style Sheets", "Cascading Style Sheets", "Computer Style Sheets", "Creative Style System"],
    answer: "Cascading Style Sheets"
  },
  {
    question: "What does HTML stand for?",
    options: ["Hyper Text Markup Language", "Hot Mail", "How To Make Lasagna", "Hyperlinks and Text Markup Language"],
    answer: "Hyper Text Markup Language"
  }
];

let currentQuestion = 0;
let score = 0;
let timer;
let timeLeft = 15;

// store user selected answers
let userAnswers = Array(quizData.length).fill(null);

function startTimer() {
  clearInterval(timer);
  timeLeft = 15;
  document.getElementById("time").textContent = timeLeft;
  timer = setInterval(() => {
    timeLeft--;
    document.getElementById("time").textContent = timeLeft;
    if (timeLeft <= 0) {
      clearInterval(timer);
      nextQuestion();
    }
  }, 1000);
}

function loadQuiz() {
  if (currentQuestion >= quizData.length) {
    showResults();
    return;
  }

  const quizEl = document.getElementById("quiz");
  const qData = quizData[currentQuestion];

  quizEl.innerHTML = `
    <h2>${qData.question}</h2>
    <div class="options">
      ${qData.options.map(opt => `
        <button 
          class="option-btn ${userAnswers[currentQuestion] === opt ? "selected" : ""}" 
          onclick="selectAnswer('${opt}')">${opt}</button>
      `).join('')}
    </div>
  `;

  startTimer();
}

function selectAnswer(selected) {
  userAnswers[currentQuestion] = selected;
  // refresh UI to highlight selection
  loadQuiz();
}

function nextQuestion() {
  if (currentQuestion < quizData.length - 1) {
    currentQuestion++;
    loadQuiz();
  } else {
    showResults();
  }
}

function prevQuestion() {
  if (currentQuestion > 0) {
    currentQuestion--;
    loadQuiz();
  }
}

function showResults() {
  clearInterval(timer);

  // calculate score
  score = 0;
  quizData.forEach((q, i) => {
    if (userAnswers[i] === q.answer) {
      score++;
    }
  });

  const quizEl = document.getElementById("quiz");
  const resultsEl = document.getElementById("results");

  quizEl.innerHTML = "";
  document.querySelector(".navigation").style.display = "none";
  document.querySelector(".timer").style.display = "none";

  resultsEl.innerHTML = `
    <h2>🎉 Quiz Finished!</h2>
    <p>Your Score: <b>${score}</b> / ${quizData.length}</p>
    <p>${score === quizData.length ? "Excellent work! 🌟" : "Good try, keep practicing! 💪"}</p>
  `;
}

loadQuiz();
