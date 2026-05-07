class QuizQuestion {
    #questionText;
    #options;

    constructor(questionText, options) {
        this.#questionText = questionText;
        this.#options = options;
    }

    get questionText() {
        return this.#questionText;
    }

    get options() {
        return this.#options;
    }
}

class Book {
    #title;
    #author;
    #description;
    #tags;
    #image;

    constructor(title, author, description, tags, image) {
        this.#title = title;
        this.#author = author;
        this.#description = description;
        this.#tags = tags;
        this.#image = image;
    }

    get title() { return this.#title; }
    get author() { return this.#author; }
    get description() { return this.#description; }
    get image() { return this.#image; }


    calculateMatchScore(userTags) {
        let score = 0;
        this.#tags.forEach(tag => {
            if (userTags.includes(tag)) {
                score++;
            }
        });
        return score;
    }
}

// 3. INSTANCIAMOS NUESTROS OBJETOS "PRO"

const quizQuestions = [
    new QuizQuestion(
        "What kind of pacing keeps you turning the pages?",
        [
            { text: "Fast-paced, edge-of-your-seat action.", value: "fast" },
            { text: "Slow-burn, creeping psychological suspense.", value: "slow" }
        ]
    ),
    // ... aquí irían las demás preguntas instanciadas con 'new QuizQuestion'
];

const bookDatabase = [
    new Book(
        "The Silent Patient",
        "Alex Michaelides",
        "A famous painter shoots her husband five times in the face and then never speaks another word.",
        ["slow", "psychological", "mystery"],
        "silent-patient.jpg"
    ),
    new Book(
        "The Whisper Man",
        "Alex North",
        "A serial killer who whispers at windows... and a copycat who brings the nightmare back.",
        ["fast", "realistic", "horror"],
        "whisper-man.jpg"
    )
];


const startBtn = document.getElementById('btn-start-quiz');
const welcomeViewSection = document.getElementById('welcome-view');
const quizViewSection = document.getElementById('quiz-view');
const quizContainer = document.getElementById('dynamic-quiz-container');

let currentQuestion = 0;
let userAnswers = [];

function startQuiz() {
    welcomeViewSection.classList.add('hidden');
    quizViewSection.classList.remove('hidden');
    quizViewSection.removeAttribute('aria-hidden');
    renderQuestion();
}

startBtn.addEventListener('click', startQuiz);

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

    console.log(`Congrats, you have found your book: ${winnerBook.title}`);
}

quizContainer.addEventListener('click', handleOptionClick);