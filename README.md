# Express Routing Checkpoint

A multi-page web application built with Node.js and Express, featuring a custom working-hours middleware.

## Pages

- **Home** `/` — Landing page with feature highlights
- **Our Services** `/services` — List of available services
- **Contact Us** `/contact` — Contact form and info

## Features

- Custom middleware that restricts access to **Monday–Friday, 09:00–17:00**
- Shared nav bar across all pages using EJS partials
- Responsive dark-themed UI styled with CSS

## Tech Stack

- [Express](https://expressjs.com/) — server and routing
- [EJS](https://ejs.co/) — template engine
- CSS — custom styling

## Getting Started

```bash
npm install
npm start
```

Then open [http://localhost:3000](http://localhost:3000) in your browser.

## Project Structure

```
├── app.js                  # Express server and middleware
├── views/
│   ├── partials/
│   │   └── navbar.ejs      # Shared nav bar
│   ├── home.ejs
│   ├── services.ejs
│   ├── contact.ejs
│   └── closed.ejs          # Shown outside working hours
└── public/
    └── css/
        └── style.css
```
