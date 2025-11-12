class Book {
    constructor(title, author) {
        this.title = title;
        this.author = author;
    }

    getDetails() {
        return `${this.title} by ${this.author}`;
    }
}

class Library {
    constructor() {
        this.books = [];
    }

    addBook(book) {
        if (book.title && book.author) {
            this.books.push(book);
            this.updateBookList();
        }
    }

    updateBookList() {
        const bookList = document.getElementById('bookList');
        if (!bookList) return;
        bookList.innerHTML = '';

        this.books.forEach(book => {
            const li = document.createElement('li');
            li.className = 'list-group-item';
            li.textContent = book.getDetails();
            bookList.appendChild(li);
        });
    }
}

const library = new Library();

document.getElementById('addBookForm').addEventListener('submit', function(event) {
    event.preventDefault();

    const title = document.getElementById('title').value.trim();
    const author = document.getElementById('author').value.trim();

    const newBook = new Book(title, author);
    library.addBook(newBook);

    document.getElementById('title').value = '';
    document.getElementById('author').value = '';
});