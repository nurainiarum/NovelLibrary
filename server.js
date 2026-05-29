const express = require('express');
const cors = require('cors');
const fs = require('fs');
const path = require('path');

const app = express();
const PORT = 3000;
const DATA_FILE = path.join(__dirname, 'data.json');

app.use(cors());
app.use(express.json());

// Melayani file statis Frontend (HTML, CSS, JS) dari folder yang sama
app.use(express.static(__dirname));

// Helper: Membaca database JSON
const readData = () => {
    try {
        const data = fs.readFileSync(DATA_FILE, 'utf8');
        return JSON.parse(data);
    } catch (error) {
        return [];
    }
};

// Helper: Menulis ke database JSON
const writeData = (data) => {
    fs.writeFileSync(DATA_FILE, JSON.stringify(data, null, 2));
};

// API: Mendapatkan semua buku
app.get('/api/books', (req, res) => {
    const books = readData();
    res.json(books);
});

// API: Menambahkan buku baru
app.post('/api/books', (req, res) => {
    const books = readData();
    const newBook = req.body;
    books.unshift(newBook); // Tambah di paling atas
    writeData(books);
    res.status(201).json(newBook);
});

// API: Mengubah data buku
app.put('/api/books/:id', (req, res) => {
    const books = readData();
    const index = books.findIndex(b => b.id === req.params.id);
    if (index !== -1) {
        books[index] = { ...books[index], ...req.body };
        writeData(books);
        res.json(books[index]);
    } else {
        res.status(404).json({ message: "Buku tidak ditemukan" });
    }
});

// API: Menghapus buku
app.delete('/api/books/:id', (req, res) => {
    let books = readData();
    books = books.filter(b => b.id !== req.params.id);
    writeData(books);
    res.json({ message: "Buku berhasil dihapus" });
});

app.listen(PORT, () => {
    console.log(`Server Backend & Frontend berjalan di http://localhost:${PORT}`);
});
