# ALBUMLOG

Repository: https://github.com/asfasfsarqrqw12/music-world

## Project Description

ALBUMLOG is a music discovery and review website inspired by Letterboxd. Users can explore featured albums, search, and send a message to the project team. The project is built with Express.js as part of the Web Technologies 2 course (Assignment 2).

## Technologies

- Node.js
- Express.js
- HTML
- CSS
- JSON

## Project Structure

```
ALBUMLOG/
├── public/
│   ├── style.css
│   └── images/
├── views/
│   ├── index.html
│   ├── about.html
│   ├── contact.html
│   └── 404.html
├── routes/
│   ├── pagesRoutes.js
│   ├── contactRoutes.js
│   ├── searchRoutes.js
│   └── itemRoutes.js
├── controllers/
│   ├── pagesController.js
│   ├── contactController.js
│   ├── searchController.js
│   └── itemController.js
├── middleware/
│   └── logger.js
├── data/
│   └── messages.json
├── app.js
├── package.json
└── README.md
```

## Available Routes

| Method | Route | Description |
|---|---|---|
| GET | / | Home page |
| GET | /about | About the team and project |
| GET | /contact | Contact form |
| POST | /contact | Submit a message (400 if a field is missing, valid messages are saved to data/messages.json) |
| GET | /search?q=value | Shows the value of query parameter q (400 if q is missing) |
| GET | /item/:id | Shows the value of route parameter id |
| any | Unknown URL | 404 page |

## Middleware

- express.static() serves files from public/
- express.urlencoded({ extended: true }) parses form data
- Custom logger (middleware/logger.js) prints the HTTP method and URL of every request

## How to Run

1. Install Node.js (version 18 or newer).
2. Run `npm install`.
3. Run `npm start`.
4. Open http://localhost:3000 in the browser.

## Team Contributions

- Amir Temirgali: routes and controllers, contact form handling, server-side validation, saving messages to data/messages.json.
- Sanzhar Bissengali: HTML views and CSS, navigation, custom logger middleware, 404 page, README.

## Use of AI Tools

We used an AI assistant (Claude) to review the finished project against the assignment criteria and to find bugs, for example the case when a POST request arrives without a body. The structure of the project and the code were written by us, and each team member can explain their own part.