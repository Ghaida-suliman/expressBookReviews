const express = require('express');
const books = require('./booksdb.js');
const { isValid, users } = require('./auth_users.js');
const public_users = express.Router();

// Register a new user
public_users.post('/register', (req, res) => {
  const { username, password } = req.body || {};
  if (!username || !password) {
    return res.status(400).json({ message: 'Username and password are required.' });
  }
  if (isValid(username)) {
    return res.status(409).json({ message: 'Username already exists.' });
  }
  users.push({ username, password });
  return res.status(201).json({ message: 'User successfully registered.' });
});

// Get all books
public_users.get('/', async (req, res) => {
  try {
    const result = await Promise.resolve(books);
    return res.status(200).json(result);
  } catch (error) {
    return res.status(500).json({ message: 'Unable to retrieve books.' });
  }
});

// Get book by ISBN
public_users.get('/isbn/:isbn', async (req, res) => {
  try {
    const book = await Promise.resolve(books[req.params.isbn]);
    if (!book) return res.status(404).json({ message: 'Book not found.' });
    return res.status(200).json({ [req.params.isbn]: book });
  } catch (error) {
    return res.status(500).json({ message: 'Unable to retrieve the book.' });
  }
});

// Get books by author (case-insensitive partial match)
public_users.get('/author/:author', async (req, res) => {
  try {
    const author = req.params.author.toLowerCase();
    const result = await Promise.resolve(
      Object.fromEntries(Object.entries(books).filter(([, book]) =>
        book.author.toLowerCase().includes(author)
      ))
    );
    return res.status(200).json(result);
  } catch (error) {
    return res.status(500).json({ message: 'Unable to retrieve books.' });
  }
});

// Get books by title (case-insensitive partial match)
public_users.get('/title/:title', async (req, res) => {
  try {
    const title = req.params.title.toLowerCase();
    const result = await Promise.resolve(
      Object.fromEntries(Object.entries(books).filter(([, book]) =>
        book.title.toLowerCase().includes(title)
      ))
    );
    return res.status(200).json(result);
  } catch (error) {
    return res.status(500).json({ message: 'Unable to retrieve books.' });
  }
});

// Get reviews for a book
public_users.get('/review/:isbn', (req, res) => {
  const book = books[req.params.isbn];
  if (!book) return res.status(404).json({ message: 'Book not found.' });
  return res.status(200).json(book.reviews);
});

module.exports.general = public_users;
