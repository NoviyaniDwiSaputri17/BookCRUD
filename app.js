const express = require('express');
const fs = require('fs');
const bodyParser = require('body-parser');

const app = express();
app.use(bodyParser.json());

const filePath = './books.json';

// 🔹 Fungsi bantu
function getBooks() {
  if (!fs.existsSync(filePath)) fs.writeFileSync(filePath, '[]');
  const data = fs.readFileSync(filePath);
  return JSON.parse(data);
}

function saveBooks(books) {
  fs.writeFileSync(filePath, JSON.stringify(books, null, 2));
}

// 🔹 [GET] Tampilkan semua buku
app.get('/books', (req, res) => {
  const books = getBooks();
  res.json(books);
});


// 🔹 [POST] Tambah buku baru
app.post('/books', (req, res) => {
  const books = getBooks();
  const newBook = req.body;
  newBook.id = books.length ? books[books.length - 1].id + 1 : 1;
  books.push(newBook); // <-- baris ini bikin data muncul di bawah
  saveBooks(books);
  res.json({ message: 'Buku berhasil ditambahkan', data: newBook });
});



// 🔹 [PUT] Update buku berdasarkan ID
app.put('/books/:id', (req, res) => {
  const books = getBooks();
  const id = parseInt(req.params.id);
  const index = books.findIndex(b => b.id === id);

  if (index === -1) {
    return res.status(404).json({ message: 'Buku tidak ditemukan' });
  }

  books[index] = { ...books[index], ...req.body };
  saveBooks(books);
  res.json({ message: 'Buku berhasil diperbarui', data: books[index] });
});

// 🔹 [DELETE] Hapus buku berdasarkan ID
app.delete('/books/:id', (req, res) => {
  const books = getBooks();
  const id = parseInt(req.params.id);
  const newBooks = books.filter(b => b.id !== id);

  if (newBooks.length === books.length) {
    return res.status(404).json({ message: 'Buku tidak ditemukan' });
  }

  saveBooks(newBooks);
  res.json({ message: 'Buku berhasil dihapus' });
});

// Jalankan server
app.listen(3000, () => {
  console.log('Server berjalan di http://localhost:3000');
});
