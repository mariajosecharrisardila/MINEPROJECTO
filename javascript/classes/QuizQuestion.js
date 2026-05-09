export class QuizQuestion {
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