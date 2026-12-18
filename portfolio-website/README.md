# Portfolio Website

My personal portfolio, made for Milestone 3 of the Lenovo LEAP Full Stack Web Development internship.

## Features

- Responsive layout for mobile and desktop
- Dark mode that remembers your choice
- Smooth scrolling navigation
- Projects loaded from JSON data
- Contact form with validation, saved to MongoDB Atlas

## Technologies

HTML, CSS, JavaScript, Node.js, Express.js, MongoDB Atlas (Mongoose)

## How to run

1. Install Node.js 22.9 or newer.
2. Run `npm install` in this folder.
3. Copy `.env.example` to `.env` and paste your MongoDB Atlas connection string in it.
4. Run `npm start`.
5. Open http://localhost:3000

The site still opens without a database, but contact messages are not saved. Never commit `.env`, because it contains the database password.

## API

| Method | Route | Purpose |
| --- | --- | --- |
| GET | `/api/projects` | Returns the project list |
| POST | `/api/contact` | Validates and saves a contact message |
