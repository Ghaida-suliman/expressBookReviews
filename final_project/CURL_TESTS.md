# cURL evidence commands

Run the API first from this folder:

```bash
npm install
npm start
```

Open a second Terminal window and run the commands below. Keep the Terminal output as evidence for the corresponding rubric items. The API uses `http://localhost:5000`.

## Q2 — Get all books
```bash
curl -i http://localhost:5000/
```

## Q3 — Get a book by ISBN
```bash
curl -i http://localhost:5000/isbn/1
```

## Q4 — Get books by author
```bash
curl -i http://localhost:5000/author/Jane
```

## Q5 — Get books by title
```bash
curl -i http://localhost:5000/title/Pride
```

## Q6 — Get a book's initial reviews
```bash
curl -i http://localhost:5000/review/1
```

## Q7 — Register a user
```bash
curl -i -X POST http://localhost:5000/register \
  -H "Content-Type: application/json" \
  -d '{"username":"ghaida","password":"Pass1234"}'
```

## Q8 — Login and receive a token
```bash
curl -i -X POST http://localhost:5000/customer/login \
  -H "Content-Type: application/json" \
  -d '{"username":"ghaida","password":"Pass1234"}'
```

Copy the token value from the login response and set it in your Terminal:

```bash
TOKEN="PASTE_TOKEN_HERE"
```

## Q9 — Add or update a review
```bash
curl -i -X PUT http://localhost:5000/customer/auth/review/1 \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer $TOKEN" \
  -d '{"review":"A very interesting and memorable book."}'
```

## Q10 — Delete your review
```bash
curl -i -X DELETE http://localhost:5000/customer/auth/review/1 \
  -H "Authorization: Bearer $TOKEN"
```

## Q1 — Fork proof
Use the public fork URL:
https://github.com/Ghaida-suliman/expressBookReviews

## Q11 — Public source-code URL
https://github.com/Ghaida-suliman/expressBookReviews/blob/main/final_project/router/general.js

**Important:** Capture the real Terminal command and response for Q2–Q10. Do not submit these commands alone as proof of their output.
