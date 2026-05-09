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


const quizQuestions = [
    new QuizQuestion(
        "What kind of pacing keeps you turning the pages?",
        [
            { text: "Fast-paced, edge-of-your-seat action.", value: "fast" },
            { text: "Slow-burn, creeping psychological suspense.", value: "slow" }
        ]
    ),
    new QuizQuestion(
        "What kind of mystery are you in the mood for?",
        [
            { text: "A twisted serial killer playing games.", value: "serial-killer" },
            { text: "Dark family secrets and domestic lies.", value: "domestic" },
            { text: "Missing persons and mysteries from the past.", value: "mystery" }
        ]
    ),
    new QuizQuestion(
        "Who do you want leading the investigation?",
        [
            { text: "A professional (Detective, FBI, or Lawyer).", value: "professional" },
            { text: "An ordinary person caught in an extraordinary nightmare.", value: "civilian" }
        ]
    ),
    new QuizQuestion(
        "Where should the nightmare take place?",
        [
            { text: "The dark streets of a city or a courtroom.", value: "urban" },
            { text: "An isolated mansion, the woods, or a small town.", value: "isolated" }
        ]
    ),
    new QuizQuestion(
        "How dark do you like the details?",
        [
            { text: "Bring on the blood and graphic descriptions.", value: "gory" },
            { text: "Keep the terror in my head (Psychological).", value: "psychological" }
        ]
    ),
];

const bookDatabase = [
    new Book(
        "Dark Secrets",
        "Michael Hjorth & Hans Rosenfeldt",
        "A brutal murder forces the police to work with a brilliant but insufferable criminal psychologist.",
        ["fast", "serial-killer", "professional", "urban", "gory"],
        "dark-secrets.jpg"
    ),
    new Book(
        "The Chestnut Man", 
        "Søren Sveistrup",
        "A killer terrifies Copenhagen, leaving a handmade doll made of matchsticks and chestnuts at each bloody crime scene.",
        ["fast", "serial-killer", "professional", "urban", "gory"],
        "chestnut-man.jpg"
    ),
    new Book(
        "The Coast-to-Coast Murders", 
        "J.D. Barker & James Patterson",
        "A serial killer travels the highways leaving terror in his wake, and an expert detective follows his trail.",
        ["fast", "serial-killer", "professional", "urban", "gory"],
        "coast-to-coast.jpg"
    ),
    new Book(
        "The Puppet Show",
        "M.W. Craven",
        "A killer is burning people alive in the stone circles of Cumbria, and a suspended detective is the only one who can stop him.",
        ["fast", "serial-killer", "professional", "isolated", "gory"],
        "puppet-show.jpg"
    ),
    new Book(
        "Fifty Fifty",
        "Steve Cavanagh",
        "Two sisters accuse each other of their father's gruesome murder. Both call 911. Who do you believe?",
        ["fast", "domestic", "professional", "urban", "psychological"],
        "fifty-fifty.jpg"
    ),
    new Book(
        "Behind Closed Doors",
        "B.A. Paris",
        "Jack and Grace seem like the perfect couple. But why does Grace never answer the phone, and why do her windows have bars?",
        ["slow", "domestic", "civilian", "isolated", "psychological"],
        "behind-closed-doors.jpg"
    ),
    new Book(
        "The Only One Left",
        "Riley Sager",
        "A caregiver arrives at a gloomy mansion to tend to the sole survivor of a family massacre that happened decades ago.",
        ["slow", "mystery", "civilian", "isolated", "psychological"],
        "only-one-left.jpg"
    ),
    new Book(
        "The God of the Woods",
        "Liz Moore",
        "A teenager vanishes from her summer camp... in the exact same woods where her brother disappeared years before.",
        ["slow", "mystery", "professional", "isolated", "psychological"],
        "god-of-woods.jpg"
    ),
    new Book(
        "Nowhere",
        "Allison Gunn",
        "A disturbing mystery that slowly unravels in a setting so oppressive it won't let you breathe.",
        ["slow", "mystery", "civilian", "isolated", "psychological"],
        "nowhere.jpg"
    ),
    new Book(
        "I've Got My Eyes on You", 
        "Mary Higgins Clark",
        "A mystery wrapped in past secrets and suspicions, where danger lurks in unexpected places.",
        ["slow", "mystery", "civilian", "urban", "psychological"],
        "eyes-on-you.jpg"
    ),

    new Book(
        "The Butcher",
        "Jennifer Hillier",
        "A serial killer from the past resurfaces, and the only one who can stop him is the granddaughter of the man who originally caught him.",
        ["fast", "serial-killer", "civilian", "urban", "gory"],
        "the-butcher.jpg"
    ),
    new Book(
        "IT",
        "Stephen King",
        "A group of outcast friends must face an ancient, shape-shifting evil that terrorizes their small town from the sewers.",
        ["slow", "mystery", "civilian", "isolated", "gory"],
        "it.jpg"
    ),
    new Book(
        "The Outsider",
        "Stephen King",
        "A gruesome crime points to the town's most beloved citizen, but physical evidence and the supernatural begin to clash.",
        ["slow", "mystery", "professional", "isolated", "gory"],
        "the-outsider.jpg"
    ),
    new Book(
        "The Housemaid",
        "Freida McFadden",
        "A woman with a dark past gets a job cleaning a mansion, but the family's secrets are far more disturbing than her own.",
        ["fast", "domestic", "civilian", "isolated", "psychological"],
        "the-housemaid.jpg"
    ),
    new Book(
        "The Inmate",
        "Freida McFadden",
        "A nurse begins working at a maximum-security prison, where she comes face to face with her terrifying past.",
        ["fast", "mystery", "professional", "isolated", "psychological"],
        "the-inmate.jpg"
    ),
    new Book(
        "Kill for Me Kill for You",
        "Steve Cavanagh",
        "Two women with a desire for revenge make a deadly pact in the darkness of the city. What could possibly go wrong?",
        ["fast", "serial-killer", "civilian", "urban", "psychological"],
        "kill-for-me.jpg"
    ),
    new Book(
        "Strange Sally Diamond",
        "Liz Nugent",
        "Sally does what her father asked before he died: put him out with the rubbish. This act unleashes an avalanche of disturbing secrets.",
        ["slow", "mystery", "civilian", "isolated", "psychological"],
        "sally-diamond.jpg"
    ),
    new Book(
        "None of This is True",
        "Lisa Jewell",
        "A popular podcaster becomes obsessed with a woman she meets on her birthday, unleashing a web of lies and danger.",
        ["slow", "domestic", "civilian", "urban", "psychological"],
        "none-of-this.jpg"
    ),
    new Book(
        "His & Hers",
        "Alice Feeney",
        "A woman is murdered. A newsreader and a detective tell the story, but neither of them is telling the truth.",
        ["fast", "domestic", "professional", "isolated", "psychological"],
        "his-and-hers.jpg"
    )
];


const startBtn = document.getElementById('btn-start-quiz');
const welcomeViewSection = document.getElementById('welcome-view');
const quizViewSection = document.getElementById('quiz-view');
const quizContainer = document.getElementById('dynamic-quiz-container');
const resultView = document.getElementById('result-view');
const dynamicResultContainer = document.getElementById('dynamic-result-container');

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

    quizViewSection.classList.add('hidden');
    resultView.classList.remove('hidden');

    dynamicResultContainer.innerHTML = `
    <h1>${winnerBook.title}</h1>
    <img src="${winnerBook.image}" alt="Cover of ${winnerBook.title}">
    <h3>By ${winnerBook.author}</h3>
    <p>${winnerBook.description}</p>
    `;
}

quizContainer.addEventListener('click', handleOptionClick);