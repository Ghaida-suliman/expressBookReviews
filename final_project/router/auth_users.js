const express = require('express');
const jwt = require('jsonwebtoken');
const books = require('./booksdb.js');
const regd_users = express.Router();

const users = [];
const JWT_SECRET = 'express-book-reviews-secret';

const isValid = (username) => users.some((user) => user.username === username);

const authenticatedUser = (username, password) =>
  users.some((user) => user.username === username && user.password === password);

// Login: return a JWT for a registered user
regd_users.post('/login', (req, res) => {
  const { username, password } = req.body || {};
  if (!username || !password || !authenticatedUser(username, password)) {
    return res.status(401).json({ message: 'Invalid username or password.' });
  }
  const token = jwt.sign({ username }, JWT_SECRET, { expiresIn: '1h' });
  return res.status(200).json({ message: 'Login successful.', token });
});

// Add or update a review (authentication is checked in index.js)
regd_users.put('/auth/review/:isbn', (req, res) => {
  const isbn = req.params.isbn;
  const review = req.body && req.body.review;
  if (!books[isbn]) return res.status(404).json({ message: 'Book not found.' });
  if (typeof review !== 'string' || !review.trim()) {
    return res.status(400).json({ message: 'A non-empty review is required.' });
  }
  const username = req.user && req.user.username;
  if (!username) return res.status(401).json({ message: 'Authentication required.' });
  books[isbn].reviews[username] = review.trim();
  return res.status(200).json({ message: 'Review added or updated successfully.', reviews: books[isbn].reviews });
});

// Delete the logged-in user's review
regd_users.delete('/auth/review/:isbn', (req, res) => {
  const isbn = req.params.isbn;
  if (!books[isbn]) return res.status(404).json({ message: 'Book not found.' });
  const username = req.user && req.user.username;
  if (!username) return res.status(401).json({ message: 'Authentication required.' });
  if (!Object.prototype.hasOwnProperty.call(books[isbn].reviews, username)) {
    return res.status(404).json({ message: 'Review not found.' });
  }
  delete books[isbn].reviews[username];
  return res.status(200).json({ message: 'Review deleted successfully.', reviews: books[isbn].reviews });
});

module.exports.authenticated = regd_users;
module.exports.isValid = isValid;
module.exports.users = users;
module.exports.JWT_SECRET = JWT_SECRET;
