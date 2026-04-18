// 1. THE QUESTIONS (Our 3 master questions)
// We use an Array [] to store Objects {} containing each question and its options.
const quizQuestions = [
    {
        question: "What kind of pacing keeps you turning the pages?",
        options: [
            { text: "Fast-paced, edge-of-your-seat action.", value: "fast" },
            { text: "Slow-burn, creeping psychological suspense.", value: "slow" }
        ]
    },
    {
        question: "What kind of twist makes a book a 5-star read for you?",
        options: [
            { text: "A mind-bending psychological twist that makes me question everything.", value: "psychological" },
            { text: "A gritty, realistic reveal that I can solve alongside the detective.", value: "realistic" }
        ]
    },
    {
        question: "How dark do you want the atmosphere to be?",
        options: [
            { text: "Keep it focused on the mystery and the investigation.", value: "mystery" },
            { text: "Borderline horror. Give me all the chills and terrifying moments.", value: "horror" }
        ]
    }
];

// 2. THE BOOK DATABASE (Our mystery library)
// Each book has 'tags' that must match the 'values' from the quiz options.
const bookDatabase = [
    {
        title: "The Silent Patient",
        author: "Alex Michaelides",
        description: "A famous painter shoots her husband five times in the face and then never speaks another word.",
        tags: ["slow", "psychological", "mystery"], 
        image: "silent-patient.jpg"
    },
    {
        title: "The Whisper Man",
        author: "Alex North",
        description: "A serial killer who whispers at windows... and a copycat who brings the nightmare back.",
        tags: ["fast", "realistic", "horror"],
        image: "whisper-man.jpg"
    }
];

// 3. VARIABLES DE ESTADO (Nuestra memoria a corto plazo)
// Usamos 'let' porque estos valores van a ir cambiando durante el juego.
const startBtn = document.getElementById('btn-start-quiz');
const welcomeViewSection = document.getElementById('welcome-view');
const quizViewSection = document.getElementById('quiz-view');
const quizContainer = document.getElementById('dynamic-quiz-container');

function startQuiz () {
    welcomeViewSection.classList.add('hidden')
    quizViewSection.classList.remove('hidden');
    quizViewSection.removeAttribute('aria-hidden');
    renderQuestion();
}

startBtn.addEventListener('click', startQuiz);

let currentQuestion = 0;

let userAnswers = [];

function renderQuestion () {
    const questionData = quizQuestions[currentQuestion];
    const optionsHTML = questionData.options.map(option => {
        return `<button class="btn" data-value="${option.value}">${option.text}</button>`; 
    }).join('');

    quizContainer.innerHTML = `
    <h3>${questionData.question}</h3>
    <div class ="options-grid">
        ${optionsHTML}
    </div>
    `;
}

function handleOptionClick (event) {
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
            const userString = userAnswers.join(',');

            const winnerBook = bookDatabase.find(book => {
                return userString === book.tags.join(',');
            });
            
            console.log(`Congrats, you have found your book ${winnerBook.title}`);
        }


quizContainer.addEventListener('click', handleOptionClick);