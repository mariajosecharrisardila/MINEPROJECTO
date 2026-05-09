import { quizQuestions, bookDatabase } from './data/database.js';

const startBtn = document.getElementById('btn-start-quiz');
const welcomeViewSection = document.getElementById('welcome-view');
const quizViewSection = document.getElementById('quiz-view');
const quizContainer = document.getElementById('dynamic-quiz-container');
const resultView = document.getElementById('result-view');
const dynamicResultContainer = document.getElementById('dynamic-result-container');
const restartBtn = document.getElementById('btn-restart-quiz');

let currentQuestion = 0;
let userAnswers = [];

function startQuiz() {
    welcomeViewSection.classList.add('hidden');
    quizViewSection.classList.remove('hidden');
    quizViewSection.removeAttribute('aria-hidden');
    renderQuestion();
}

function renderQuestion() {
    const questionData = quizQuestions[currentQuestion];
    
    const optionsHTML = questionData.options.map(option => {
        return `<button class="btn" data-value="${option.value}">${option.text}</button>`; 
    }).join('');

    quizContainer.innerHTML = `
    <h3>${questionData.questionText}</h3>
    <div class="options-grid">
        ${optionsHTML}
    </div>
    `;
}

function handleOptionClick(event) {
    if (event.target.matches('.btn')) {
        userAnswers.push(event.target.dataset.value);

        currentQuestion++;

        if (currentQuestion < quizQuestions.length) {
            renderQuestion();
        } else {
            calculateResult();
        }
    }
}

function calculateResult() {
    let highestScore = 0;
    let winnerBook = null;

    bookDatabase.forEach(book => {
        const score = book.calculateMatchScore(userAnswers);
        
        if (score > highestScore) {
            highestScore = score;
            winnerBook = book;
        }
    });

    quizViewSection.classList.add('hidden');
    resultView.classList.remove('hidden');

    dynamicResultContainer.innerHTML = `
    <h1>${winnerBook.title}</h1>
    <img src="./img/${winnerBook.image}" alt="Cover of ${winnerBook.title}">
    <h3>By ${winnerBook.author}</h3>
    <p>${winnerBook.description}</p>
    `;
}

function restartQuiz() {
    currentQuestion = 0;
    userAnswers = [];
    resultView.classList.add('hidden');
    startQuiz();
}

// Event Listeners
startBtn.addEventListener('click', startQuiz);
restartBtn.addEventListener('click', restartQuiz);
quizContainer.addEventListener('click', handleOptionClick);