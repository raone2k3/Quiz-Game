// Dom elements
const startScreen = document.getElementById("start-screen");
const quizScreen = document.getElementById("quiz-screen");
const resultScreen = document.getElementById("result-screen");
const startButton = document.getElementById("start-btn");
const questionText = document.getElementById("question-text");
const answersContainer = document.getElementById("answers-container");
const currentQuestionSpan = document.getElementById("current-question");
const totalQuestionSpan = document.getElementById("total-questions");
const scoreSpan = document.getElementById("score");
const finalScoreSpan = document.getElementById("final-score");
const maxScoreSpan = document.getElementById("max-score");
const resultMessage = document.getElementById("result-message");
const restartButton = document.getElementById("restart-btn");
const progressBar = document.getElementById("progress");

//quiz questions
const quizQuestions = [
  {
    question: "What is the capital o France?",
    answers: [
      { text: "London", correct: false },
      { text: "Berlin", correct: false },
      { text: "Paris", correct: true },
      { text: "Madrid", correct: false },
    ],
  },
  {
    question: "Where is the Tipu Sultan palace located?",
    answers: [
      { text: "Bengaluru", correct: false },
      { text: "Mysore", correct: true },
      { text: "Manglore", correct: false },
      { text: "Vellore", correct: false },
    ],
  },
  {
    question: " Which Food is famous in Gujarat?",
    answers: [
      { text: "Dhokla", correct: true },
      { text: "Paneer", correct: false },
      { text: "idli", correct: false },
      { text: "Dosai", correct: false },
    ],
  },
  {
    question: "What is the capital of Russia?",
    answers: [
      { text: "London", correct: false },
      { text: "Moscow", correct: true },
      { text: "Paris", correct: false },
      { text: "Madrid", correct: false },
    ],
  },
  {
    question: "What is the capital of Italy?",
    answers: [
      { text: "London", correct: false },
      { text: "Berlin", correct: false },
      { text: "Rome", correct: true },
      { text: "Madrid", correct: false },
    ],
  },
];

// quiz state vars

let currentQuestionIndex = 0;
let score = 0;
let answersDisabled = false;

totalQuestionSpan.textContent = quizQuestions.length;
maxScoreSpan.textContent = quizQuestions.length;

// event listeners
startButton.addEventListener("click", startQuiz);
restartButton.addEventListener("click", restartQuiz);

function startQuiz() {
  // console.log(answersContainer.children);
  // reset vars
  currentQuestionIndex = 0;
  score = 0;
  scoreSpan.textContent = 0;

  startScreen.classList.remove("active");
  quizScreen.classList.add("active");

  showQuestion();
}

function showQuestion() {
  // rest state
  answersDisabled = false;

  const currentQuestion = quizQuestions[currentQuestionIndex];

  currentQuestionSpan.textContent = currentQuestionIndex + 1;

  const progressPercent = (currentQuestionIndex / quizQuestions.length) * 100;
  progressBar.style.width = progressPercent + "%";

  questionText.textContent = currentQuestion.question;

  // todo: explain this in a second
  answersContainer.innerHTML = "";

  currentQuestion.answers.forEach((answer) => {
    const button = document.createElement("button");
    button.textContent = answer.text;
    button.classList.add("answer-btn");

    // what is dataset?
    button.dataset.correct = answer.correct;

    button.addEventListener("click", selectAnswer);

    answersContainer.appendChild(button);
  });
}

function selectAnswer(event) {
  // optimization check
  if (answersDisabled) return;
  answersDisabled = true;

  const selectedButton = event.target;
  const isCorrect = selectedButton.dataset.correct === "true";

  // Here array.from() is used to convvert the nodelist returned by answersContainers.children into an array,this is because the nodelist is not an array we need to use the foreach method
  Array.from(answersContainer.children).forEach((button) => {
    if (button.dataset.correct === "true") {
      button.classList.add("correct");
    } else if (button === selectedButton) {
      button.classList.add("incorrect");
    }
  });

  if (isCorrect) {
    score++;
    scoreSpan.textContent = score;
  }

  setTimeout(() => {
    currentQuestionIndex++;

    //check if there are more questions or if the quiz is over
    if (currentQuestionIndex < quizQuestions.length) {
      showQuestion();
    } else {
      showResults();
    }
  }, 1000);
}

function showResults() {
  quizScreen.classList.remove("active");
  resultScreen.classList.add("active");

  finalScoreSpan.textContent = score;

  const percentage = (score / quizQuestions.length) * 100;
  if (percentage === 100) {
    resultMessage.textContent = "Prefect Score";
  } else if (percentage >= 80) {
    resultMessage.textContent = "Keep it up ";
  } else if (percentage >= 60) {
    resultMessage.textContent = "Good effort";
  } else if (percentage >= 40) {
    resultMessage.textContent = "Not bad";
  } else {
    resultMessage.textContent = "You'll get better ";
  }
}

function restartQuiz() {
  resultScreen.classList.remove("active");

  startQuiz();
}
