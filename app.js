/* ===========================================================
   NovelVerse — app.js
   Implementasi 4 Pilar OOP:
     1. ENCAPSULATION   → Private fields (#) & getter/setter
     2. ABSTRACTION     → Abstract base class LiteraryWork
     3. INHERITANCE     → Novel, Manga, Poetry extends LiteraryWork
     4. POLYMORPHISM    → Override getDescription(), getIcon(), render()
   =========================================================== */

// ================================================================
//  ABSTRACTION + ENCAPSULATION: Base class LiteraryWork
//  - Bertindak sebagai "abstract class" — tidak boleh di-instantiate langsung
//  - Semua field private (#) → ENCAPSULATION
//  - Method abstrak getDescription(), getIcon() → ABSTRACTION
// ================================================================
class LiteraryWork {
    // ---- ENCAPSULATION: Private fields ----
    #title;
    #author;
    #year;
    #genre;
    #synopsis;
    #rating;
    #id;

    constructor(title, author, year, genre, synopsis, rating) {
        // ABSTRACTION: Cegah instantiasi langsung dari class abstrak
        if (new.target === LiteraryWork) {
            throw new Error(
                "LiteraryWork adalah class abstrak — tidak bisa di-instantiate langsung. " +
                "Gunakan Novel, Manga, atau Poetry."
            );
        }

        // ENCAPSULATION: Validasi sebelum menyimpan ke field private
        this.#title = this.#validateString(title, "Judul");
        this.#author = this.#validateString(author, "Penulis");
        this.#year = this.#validateYear(year);
        this.#genre = this.#validateString(genre, "Genre");
        this.#synopsis = this.#validateString(synopsis, "Sinopsis");
        this.#rating = this.#validateRating(rating);
        this.#id = this.#generateId();
    }

    // ---- ENCAPSULATION: Getter (read-only access) ----
    get title() { return this.#title; }
    get author() { return this.#author; }
    get year() { return this.#year; }
    get genre() { return this.#genre; }
    get synopsis() { return this.#synopsis; }
    get rating() { return this.#rating; }
    get id() { return this.#id; }
    set id(value) { this.#id = value; }

    // ---- ENCAPSULATION: Setter dengan validasi ----
    set title(value) { this.#title = this.#validateString(value, "Judul"); }
    set author(value) { this.#author = this.#validateString(value, "Penulis"); }
    set rating(value) { this.#rating = this.#validateRating(value); }

    // ---- ENCAPSULATION: Private methods untuk validasi ----
    #validateString(value, fieldName) {
        if (!value || typeof value !== "string" || value.trim().length === 0) {
            throw new Error(`${fieldName} harus berupa teks yang valid.`);
        }
        return value.trim();
    }

    #validateYear(year) {
        const y = parseInt(year);
        if (isNaN(y) || y < 1800 || y > 2030) {
            throw new Error("Tahun harus antara 1800 dan 2030.");
        }
        return y;
    }

    #validateRating(rating) {
        const r = parseFloat(rating);
        if (isNaN(r) || r < 1 || r > 5) {
            throw new Error("Rating harus antara 1 dan 5.");
        }
        return Math.round(r * 10) / 10;
    }

    #generateId() {
        return `book-${Date.now()}-${Math.random().toString(36).substring(2, 7)}`;
    }

    // ---- ENCAPSULATION: Method publik untuk menampilkan bintang ----
    getStars() {
        const full = Math.floor(this.#rating);
        const half = this.#rating % 1 >= 0.5 ? 1 : 0;
        const empty = 5 - full - half;
        return "★".repeat(full) + (half ? "☆" : "") + "☆".repeat(empty);
    }

    // ---- ABSTRACTION: Method abstrak — HARUS di-override oleh subclass ----
    getTypeName() {
        throw new Error("Method abstrak getTypeName() harus di-implement oleh subclass.");
    }

    getIcon() {
        throw new Error("Method abstrak getIcon() harus di-implement oleh subclass.");
    }

    getDescription() {
        throw new Error("Method abstrak getDescription() harus di-implement oleh subclass.");
    }

    getBadgeClass() {
        throw new Error("Method abstrak getBadgeClass() harus di-implement oleh subclass.");
    }

    getExtraInfo() {
        return ""; // Default — bisa di-override
    }

    // ---- POLYMORPHISM: Method render() — akan berbeda perilakunya pada setiap subclass ----
    render() {
        throw new Error("Method abstrak render() harus di-implement oleh subclass.");
    }

    // Method non-abstrak yang digunakan bersama oleh semua subclass
    renderModalContent() {
        return `
            <div class="modal-type-icon">${this.getIcon()}</div>
            <div class="modal-title">${this.#title}</div>
            <div class="modal-author">oleh <strong>${this.#author}</strong></div>
            <div class="modal-meta">
                <span class="modal-meta-tag gold">${this.getStars()} ${this.#rating}</span>
                <span class="modal-meta-tag">${this.getTypeName()}</span>
                <span class="modal-meta-tag">${this.#genre}</span>
                <span class="modal-meta-tag">${this.#year}</span>
                ${this.getExtraInfo() ? `<span class="modal-meta-tag gold">${this.getExtraInfo()}</span>` : ""}
            </div>
            <div class="modal-synopsis-title">Sinopsis</div>
            <div class="modal-synopsis">${this.#synopsis}</div>
            <div class="modal-description">${this.getDescription()}</div>
        `;
    }
}


// ================================================================
//  INHERITANCE + POLYMORPHISM: Class Novel
//  - Mewarisi LiteraryWork (INHERITANCE)
//  - Override getDescription(), getIcon(), render() (POLYMORPHISM)
//  - Menambahkan field private #pageCount (ENCAPSULATION)
// ================================================================
class Novel extends LiteraryWork {
    #pageCount;

    constructor(title, author, year, genre, synopsis, rating, pageCount = 300) {
        // INHERITANCE: Memanggil constructor parent
        super(title, author, year, genre, synopsis, rating);
        this.#pageCount = parseInt(pageCount) || 300;
    }

    // ENCAPSULATION: Getter untuk field privat Novel
    get pageCount() { return this.#pageCount; }

    // ---- POLYMORPHISM: Override method-method dari LiteraryWork ----
    getTypeName() {
        return "Novel";
    }

    getIcon() {
        return "📖";
    }

    getBadgeClass() {
        return "badge-novel";
    }

    getExtraInfo() {
        return `${this.#pageCount} halaman`;
    }

    // POLYMORPHISM: Deskripsi khusus untuk Novel
    getDescription() {
        return `"${this.title}" adalah sebuah novel bergenre ${this.genre} karya ${this.author}, ` +
               `diterbitkan tahun ${this.year}. Dengan ${this.#pageCount} halaman, novel ini ` +
               `mendapat rating ${this.rating}/5 dari para pembaca.`;
    }

    // POLYMORPHISM: Render card khusus Novel
    render() {
        return `
            <div class="book-card" data-id="${this.id}" data-type="Novel" onclick="app.showBookDetail('${this.id}')">
                <div class="book-card-header">
                    <span class="book-type-badge badge-novel">${this.getIcon()} Novel</span>
                    <span class="book-rating">${this.getStars()} ${this.rating}</span>
                </div>
                <h3 class="book-card-title">${this.title}</h3>
                <p class="book-card-author">oleh ${this.author}</p>
                <p class="book-card-synopsis">${this.synopsis}</p>
                <p class="book-card-extra">📄 ${this.#pageCount} halaman</p>
                <div class="book-card-footer">
                    <span class="book-card-genre">${this.genre}</span>
                    <span class="book-card-year">${this.year}</span>
                </div>
            </div>
        `;
    }
}


// ================================================================
//  INHERITANCE + POLYMORPHISM: Class Manga
//  - Mewarisi LiteraryWork (INHERITANCE)
//  - Override method-method (POLYMORPHISM)
//  - Menambahkan #volumes, #isOngoing (ENCAPSULATION)
// ================================================================
class Manga extends LiteraryWork {
    #volumes;
    #isOngoing;

    constructor(title, author, year, genre, synopsis, rating, volumes = 1, isOngoing = false) {
        super(title, author, year, genre, synopsis, rating);
        this.#volumes = parseInt(volumes) || 1;
        this.#isOngoing = Boolean(isOngoing);
    }

    get volumes() { return this.#volumes; }
    get isOngoing() { return this.#isOngoing; }

    getTypeName() {
        return "Manga";
    }

    getIcon() {
        return "📘";
    }

    getBadgeClass() {
        return "badge-manga";
    }

    getExtraInfo() {
        return `${this.#volumes} vol. ${this.#isOngoing ? "(Ongoing)" : "(Tamat)"}`;
    }

    // POLYMORPHISM: Deskripsi khusus untuk Manga
    getDescription() {
        const status = this.#isOngoing ? "masih berlanjut" : "telah tamat";
        return `"${this.title}" adalah manga ${this.genre} karya ${this.author}, ` +
               `pertama terbit tahun ${this.year}. Saat ini memiliki ${this.#volumes} volume ` +
               `dan ${status}. Rating: ${this.rating}/5.`;
    }

    // POLYMORPHISM: Render card khusus Manga
    render() {
        return `
            <div class="book-card" data-id="${this.id}" data-type="Manga" onclick="app.showBookDetail('${this.id}')">
                <div class="book-card-header">
                    <span class="book-type-badge badge-manga">${this.getIcon()} Manga</span>
                    <span class="book-rating">${this.getStars()} ${this.rating}</span>
                </div>
                <h3 class="book-card-title">${this.title}</h3>
                <p class="book-card-author">oleh ${this.author}</p>
                <p class="book-card-synopsis">${this.synopsis}</p>
                <p class="book-card-extra">📚 ${this.#volumes} Volume ${this.#isOngoing ? "• Ongoing" : "• Tamat"}</p>
                <div class="book-card-footer">
                    <span class="book-card-genre">${this.genre}</span>
                    <span class="book-card-year">${this.year}</span>
                </div>
            </div>
        `;
    }
}


// ================================================================
//  INHERITANCE + POLYMORPHISM: Class Poetry
//  - Mewarisi LiteraryWork (INHERITANCE)
//  - Override method-method (POLYMORPHISM)
//  - Menambahkan #style, #poemCount (ENCAPSULATION)
// ================================================================
class Poetry extends LiteraryWork {
    #style;
    #poemCount;

    constructor(title, author, year, genre, synopsis, rating, style = "Bebas", poemCount = 20) {
        super(title, author, year, genre, synopsis, rating);
        this.#style = style || "Bebas";
        this.#poemCount = parseInt(poemCount) || 20;
    }

    get style() { return this.#style; }
    get poemCount() { return this.#poemCount; }

    getTypeName() {
        return "Puisi";
    }

    getIcon() {
        return "📜";
    }

    getBadgeClass() {
        return "badge-poetry";
    }

    getExtraInfo() {
        return `Gaya: ${this.#style} • ${this.#poemCount} sajak`;
    }

    // POLYMORPHISM: Deskripsi khusus untuk Poetry
    getDescription() {
        return `"${this.title}" adalah kumpulan puisi bergaya ${this.#style} karya ${this.author}, ` +
               `berisi ${this.#poemCount} sajak bergenre ${this.genre}. Diterbitkan tahun ${this.year} ` +
               `dengan rating ${this.rating}/5.`;
    }

    // POLYMORPHISM: Render card khusus Poetry
    render() {
        return `
            <div class="book-card" data-id="${this.id}" data-type="Poetry" onclick="app.showBookDetail('${this.id}')">
                <div class="book-card-header">
                    <span class="book-type-badge badge-poetry">${this.getIcon()} Puisi</span>
                    <span class="book-rating">${this.getStars()} ${this.rating}</span>
                </div>
                <h3 class="book-card-title">${this.title}</h3>
                <p class="book-card-author">oleh ${this.author}</p>
                <p class="book-card-synopsis">${this.synopsis}</p>
                <p class="book-card-extra">✍️ Gaya ${this.#style} • ${this.#poemCount} sajak</p>
                <div class="book-card-footer">
                    <span class="book-card-genre">${this.genre}</span>
                    <span class="book-card-year">${this.year}</span>
                </div>
            </div>
        `;
    }
}


// ================================================================
//  ENCAPSULATION: BookLibrary (App Controller)
//  - Mengelola koleksi buku dengan private field #books
//  - Semua interaksi melalui public API
// ================================================================
class BookLibrary {
    #books;
    #filteredBooks;
    #currentFilter;
    #searchQuery;

    constructor() {
        this.#books = [];
        this.#filteredBooks = [];
        this.#currentFilter = "all";
        this.#searchQuery = "";
    }

    // ENCAPSULATION: Akses koleksi buku hanya melalui getter
    get books() { return [...this.#books]; } // Return copy, bukan referensi
    get totalBooks() { return this.#books.length; }
    get uniqueAuthors() {
        return new Set(this.#books.map(b => b.author)).size;
    }
    get uniqueGenres() {
        return new Set(this.#books.map(b => b.genre)).size;
    }

    // CRUD: Menghapus buku (Delete)
    removeBook(id) {
        this.#books = this.#books.filter(b => b.id !== id);
        this.#applyFilters();
    }

    // CRUD: Memperbarui buku (Update)
    updateBook(oldId, newBook) {
        const index = this.#books.findIndex(b => b.id === oldId);
        if (index !== -1) {
            this.#books[index] = newBook;
            this.#applyFilters();
        }
    }

    // ENCAPSULATION: Method publik untuk menambah buku
    addBook(book, atStart = false) {
        if (!(book instanceof LiteraryWork)) {
            throw new Error("Hanya objek LiteraryWork yang bisa ditambahkan.");
        }
        if (atStart) this.#books.unshift(book);
        else this.#books.push(book);
        this.#applyFilters();
        return book;
    }

    // ENCAPSULATION: Private method untuk filtering
    #applyFilters() {
        let results = [...this.#books];

        // Filter by type
        if (this.#currentFilter !== "all") {
            results = results.filter(book => book.getTypeName() === this.#currentFilter || 
                                              book.constructor.name === this.#currentFilter);
        }

        // Filter by search query
        if (this.#searchQuery) {
            const q = this.#searchQuery.toLowerCase();
            results = results.filter(book =>
                book.title.toLowerCase().includes(q) ||
                book.author.toLowerCase().includes(q) ||
                book.genre.toLowerCase().includes(q) ||
                book.getTypeName().toLowerCase().includes(q) ||
                book.constructor.name.toLowerCase().includes(q)
            );
        }

        this.#filteredBooks = results;
    }

    setFilter(filter) {
        this.#currentFilter = filter;
        this.#applyFilters();
    }

    setSearchQuery(query) {
        this.#searchQuery = query;
        this.#applyFilters();
    }

    getFilteredBooks() {
        return [...this.#filteredBooks];
    }

    findBookById(id) {
        return this.#books.find(book => book.id === id) || null;
    }
}


// ================================================================
//  APPLICATION INITIALIZATION & EVENT HANDLING
// ================================================================
class App {
    #library;
    #elements;
    #isFirstLoad = true;

    constructor() {
        this.#library = new BookLibrary();
        this.#elements = {};
        this.#init();
    }

    async #init() {
        // Cache DOM elements
        this.#elements = {
            bookGrid: document.getElementById("book-grid"),
            searchInput: document.getElementById("search-input"),
            filterChips: document.getElementById("filter-chips"),
            bookForm: document.getElementById("add-book-form"),
            bookTypeSelect: document.getElementById("book-type"),
            modal: document.getElementById("book-modal"),
            modalBody: document.getElementById("modal-body"),
            modalClose: document.getElementById("modal-close-btn"),
            emptyState: document.getElementById("empty-state"),
            statTotal: document.getElementById("stat-total"),
            statGenres: document.getElementById("stat-genres"),
            statAuthors: document.getElementById("stat-authors"),
            novelField: document.getElementById("novel-field"),
            mangaField: document.getElementById("manga-field"),
            poetryField: document.getElementById("poetry-field"),
            mobileMenuBtn: document.getElementById("mobile-menu-btn"),
            navLinks: document.querySelector(".nav-links"),
            toastContainer: document.getElementById("toast-container"),
        };

        this.#bindEvents();
        this.#createParticles();
        await this.#fetchBooks();
    }

    // ---- Ambil data dari Backend ----
    async #fetchBooks() {
        try {
            const res = await fetch('http://localhost:3000/api/books');
            const data = await res.json();
            
            data.forEach(bookData => {
                let book;
                switch (bookData.type) {
                    case "Novel":
                        book = new Novel(bookData.title, bookData.author, bookData.year, bookData.genre, bookData.synopsis, bookData.rating, bookData.pages);
                        break;
                    case "Manga":
                        book = new Manga(bookData.title, bookData.author, bookData.year, bookData.genre, bookData.synopsis, bookData.rating, bookData.volumes, bookData.ongoing);
                        break;
                    case "Poetry":
                        book = new Poetry(bookData.title, bookData.author, bookData.year, bookData.genre, bookData.synopsis, bookData.rating, bookData.style);
                        break;
                }
                if (book) {
                    book.id = bookData.id;
                    this.#library.addBook(book, false);
                }
            });
            this.#renderBooks();
            this.#updateStats();
        } catch (error) {
            this.#showToast("Gagal memuat data dari server. Pastikan server.js berjalan.", "error");
        }
    }

    // ---- Event Bindings ----
    #bindEvents() {
        // Search
        this.#elements.searchInput.addEventListener("input", (e) => {
            this.#library.setSearchQuery(e.target.value);
            this.#renderBooks();
        });

        // Filter chips
        this.#elements.filterChips.addEventListener("click", (e) => {
            if (e.target.classList.contains("chip")) {
                document.querySelectorAll(".chip").forEach(c => c.classList.remove("active"));
                e.target.classList.add("active");
                this.#library.setFilter(e.target.dataset.filter);
                this.#renderBooks();
            }
        });

        // Form: Show/hide conditional fields
        this.#elements.bookTypeSelect.addEventListener("change", (e) => {
            this.#elements.novelField.style.display = e.target.value === "Novel" ? "block" : "none";
            this.#elements.mangaField.style.display = e.target.value === "Manga" ? "block" : "none";
            this.#elements.poetryField.style.display = e.target.value === "Poetry" ? "block" : "none";
        });

        // Form submission
        this.#elements.bookForm.addEventListener("submit", async (e) => {
            e.preventDefault();
            await this.#handleAddBook();
        });

        // Modal close
        this.#elements.modalClose.addEventListener("click", () => this.#closeModal());
        this.#elements.modal.addEventListener("click", (e) => {
            if (e.target === this.#elements.modal) this.#closeModal();
        });
        document.addEventListener("keydown", (e) => {
            if (e.key === "Escape") this.#closeModal();
        });

        // Navbar scroll
        window.addEventListener("scroll", () => {
            const nav = document.getElementById("main-nav");
            nav.classList.toggle("scrolled", window.scrollY > 50);
        });

        // Mobile menu
        this.#elements.mobileMenuBtn.addEventListener("click", () => {
            this.#elements.mobileMenuBtn.classList.toggle("active");
            this.#elements.navLinks.classList.toggle("open");
        });

        // Close mobile menu on link click
        this.#elements.navLinks.querySelectorAll(".nav-link").forEach(link => {
            link.addEventListener("click", () => {
                this.#elements.mobileMenuBtn.classList.remove("active");
                this.#elements.navLinks.classList.remove("open");
            });
        });

        // Active nav link on scroll
        this.#setupScrollSpy();
    }

    #setupScrollSpy() {
        const sections = document.querySelectorAll("section[id]");
        const navLinks = document.querySelectorAll(".nav-link");

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    navLinks.forEach(link => {
                        link.classList.toggle(
                            "active",
                            link.getAttribute("href") === `#${entry.target.id}`
                        );
                    });
                }
            });
        }, { threshold: 0.3, rootMargin: `-${parseInt(getComputedStyle(document.documentElement).getPropertyValue('--nav-height'))}px 0px 0px 0px` });

        sections.forEach(section => observer.observe(section));
    }

    // ---- Hero Particles ----
    #createParticles() {
        const container = document.getElementById("hero-particles");
        for (let i = 0; i < 25; i++) {
            const particle = document.createElement("div");
            particle.classList.add("particle");
            particle.style.left = `${Math.random() * 100}%`;
            particle.style.top = `${60 + Math.random() * 40}%`;
            particle.style.animationDuration = `${6 + Math.random() * 10}s`;
            particle.style.animationDelay = `${Math.random() * 8}s`;
            particle.style.width = `${2 + Math.random() * 3}px`;
            particle.style.height = particle.style.width;
            container.appendChild(particle);
        }
    }

    // ---- POLYMORPHISM IN ACTION: renderBooks ----
    // Setiap objek book.render() dipanggil dengan cara yang sama,
    // tetapi menghasilkan output berbeda sesuai tipe (Novel/Manga/Poetry)
    #renderBooks() {
        const books = this.#library.getFilteredBooks();
        const grid = this.#elements.bookGrid;

        if (books.length === 0) {
            grid.innerHTML = "";
            this.#elements.emptyState.style.display = "block";
            return;
        }

        this.#elements.emptyState.style.display = "none";

        // ★ POLYMORPHISM: Satu loop, tiga perilaku berbeda ★
        grid.innerHTML = books.map((book, i) => {
            // book bisa Novel, Manga, atau Poetry
            // render() menghasilkan HTML yang berbeda untuk masing-masing!
            const html = book.render();
            return html.replace(
                'class="book-card"',
                `class="book-card" style="animation-delay: ${i * 0.08}s"`
            );
        }).join("");
    }

    // ---- Show Book Detail (Modal) ----
    showBookDetail(bookId) {
        const book = this.#library.findBookById(bookId);
        if (!book) return;

        // POLYMORPHISM: renderModalContent() juga polymorphic
        this.#elements.modalBody.innerHTML = book.renderModalContent() + `
            <div class="modal-actions" style="margin-top: 1.5rem; display: flex; gap: 1rem; border-top: 1px solid var(--bg-glass-border); padding-top: 1.5rem;">
                <button onclick="app.editBook('${book.id}')" class="btn-submit" style="background: var(--info); flex: 1; margin: 0; padding: 0.8rem;">✏️ Edit Data</button>
                <button onclick="app.deleteBook('${book.id}')" class="btn-submit" style="background: var(--danger); flex: 1; margin: 0; padding: 0.8rem;">🗑️ Hapus Buku</button>
            </div>
        `;
        this.#elements.modal.classList.add("active");
        document.body.style.overflow = "hidden";
    }

    // CRUD: Hapus Buku
    async deleteBook(id) {
        if (confirm("Apakah Anda yakin ingin menghapus buku ini?")) {
            try {
                const res = await fetch(`http://localhost:3000/api/books/${id}`, { method: 'DELETE' });
                if (!res.ok) throw new Error("Gagal menghapus data di server");
                
                this.#library.removeBook(id);
                this.#closeModal();
                this.#renderBooks();
                this.#updateStats();
                this.#showToast("🗑️ Buku berhasil dihapus!", "success");
            } catch (error) {
                this.#showToast(`❌ ${error.message}`, "error");
            }
        }
    }

    // CRUD: Persiapan Edit Buku
    editBook(id) {
        const book = this.#library.findBookById(id);
        if (!book) return;

        this.#closeModal();
        
        // Isi form dengan data yang ada
        document.getElementById("book-type").value = book.constructor.name;
        document.getElementById("book-title").value = book.title;
        document.getElementById("book-author").value = book.author;
        document.getElementById("book-year").value = book.year;
        document.getElementById("book-genre").value = book.genre;
        document.getElementById("book-rating").value = book.rating;
        document.getElementById("book-synopsis").value = book.synopsis;

        // Trigger change event untuk menampilkan field khusus
        this.#elements.bookTypeSelect.dispatchEvent(new Event('change'));

        if (book.constructor.name === "Novel") {
            document.getElementById("novel-pages").value = book.pageCount;
        } else if (book.constructor.name === "Manga") {
            document.getElementById("manga-volumes").value = book.volumes;
        } else if (book.constructor.name === "Poetry") {
            document.getElementById("poetry-style").value = book.style;
        }

        // Set state sedang mengedit
        this.#elements.bookForm.dataset.editingId = id;
        document.getElementById("submit-book-btn").querySelector("span").textContent = "Simpan Perubahan";
        
        // Scroll ke form
        document.getElementById("add-book").scrollIntoView({ behavior: "smooth" });
    }

    #closeModal() {
        this.#elements.modal.classList.remove("active");
        document.body.style.overflow = "";
    }

    // ---- Add Book Handler ----
    async #handleAddBook() {
        try {
            const type = document.getElementById("book-type").value;
            const title = document.getElementById("book-title").value;
            const author = document.getElementById("book-author").value;
            const year = document.getElementById("book-year").value;
            const genre = document.getElementById("book-genre").value;
            const rating = document.getElementById("book-rating").value;
            const synopsis = document.getElementById("book-synopsis").value;

            let newBook;

            // POLYMORPHISM: Factory pattern — membuat objek berbeda berdasarkan tipe
            switch (type) {
                case "Novel":
                    const pages = document.getElementById("novel-pages").value || 300;
                    newBook = new Novel(title, author, year, genre, synopsis, rating, pages);
                    break;
                case "Manga":
                    const volumes = document.getElementById("manga-volumes").value || 1;
                    newBook = new Manga(title, author, year, genre, synopsis, rating, volumes, true);
                    break;
                case "Poetry":
                    const style = document.getElementById("poetry-style").value || "Bebas";
                    newBook = new Poetry(title, author, year, genre, synopsis, rating, style);
                    break;
                default:
                    throw new Error("Pilih tipe buku terlebih dahulu.");
            }

            const payload = {
                id: newBook.id,
                type: type,
                title: newBook.title,
                author: newBook.author,
                year: newBook.year,
                genre: newBook.genre,
                synopsis: newBook.synopsis,
                rating: newBook.rating,
                pages: newBook.pageCount,
                volumes: newBook.volumes,
                ongoing: newBook.ongoing,
                style: newBook.style
            };

            const editingId = this.#elements.bookForm.dataset.editingId;
            if (editingId) {
                payload.id = editingId;
                const res = await fetch(`http://localhost:3000/api/books/${editingId}`, {
                    method: 'PUT',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify(payload)
                });
                if (!res.ok) throw new Error("Gagal menyimpan perubahan ke server");
                
                newBook.id = editingId;
                this.#library.updateBook(editingId, newBook);
                this.#showToast(`✅ Perubahan "${title}" berhasil disimpan!`, "success");
                delete this.#elements.bookForm.dataset.editingId;
                document.getElementById("submit-book-btn").querySelector("span").textContent = "Tambahkan ke Perpustakaan";
            } else {
                const res = await fetch('http://localhost:3000/api/books', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify(payload)
                });
                if (!res.ok) throw new Error("Gagal menyimpan ke server");
                
                const savedData = await res.json();
                newBook.id = savedData.id;
                this.#library.addBook(newBook, true);
                this.#showToast(`✅ "${title}" berhasil ditambahkan!`, "success");
            }

            this.#renderBooks();
            this.#updateStats();
            this.#elements.bookForm.reset();
            this.#elements.novelField.style.display = "none";
            this.#elements.mangaField.style.display = "none";
            this.#elements.poetryField.style.display = "none";

            // Scroll to catalog
            document.getElementById("catalog").scrollIntoView({ behavior: "smooth" });

        } catch (error) {
            this.#showToast(`❌ ${error.message}`, "error");
        }
    }

    // ---- Update Stats ----
    #updateStats() {
        if (this.#isFirstLoad) {
            this.#animateNumber(this.#elements.statTotal, this.#library.totalBooks);
            this.#animateNumber(this.#elements.statGenres, this.#library.uniqueGenres);
            this.#animateNumber(this.#elements.statAuthors, this.#library.uniqueAuthors);
            this.#isFirstLoad = false;
        } else {
            this.#elements.statTotal.textContent = this.#library.totalBooks;
            this.#elements.statGenres.textContent = this.#library.uniqueGenres;
            this.#elements.statAuthors.textContent = this.#library.uniqueAuthors;
        }
    }

    #animateNumber(element, target) {
        const duration = 1000;
        const start = parseInt(element.textContent) || 0;
        const increment = (target - start) / (duration / 16);
        let current = start;

        const step = () => {
            current += increment;
            if ((increment > 0 && current >= target) || (increment < 0 && current <= target)) {
                element.textContent = target;
                return;
            }
            element.textContent = Math.round(current);
            requestAnimationFrame(step);
        };

        requestAnimationFrame(step);
    }

    // ---- Toast Notification ----
    #showToast(message, type = "success") {
        const toast = document.createElement("div");
        toast.className = `toast ${type}`;
        toast.textContent = message;
        this.#elements.toastContainer.appendChild(toast);

        setTimeout(() => {
            toast.style.opacity = "0";
            toast.style.transform = "translateY(10px)";
            toast.style.transition = "all 0.3s ease";
            setTimeout(() => toast.remove(), 300);
        }, 3500);
    }
}


// ================================================================
//  BOOTSTRAP APPLICATION
// ================================================================
const app = new App();
