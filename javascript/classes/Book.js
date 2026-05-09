export class Book {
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