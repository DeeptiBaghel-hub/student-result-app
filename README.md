
# Student Result Management System

A beginner-friendly React CRUD project using `useState`, Fetch API, and JSON Server.

## Requirements

- Node.js and npm
- VS Code (recommended)

## Installation

Open a terminal inside the project folder and run:

```bash
npm install
```

## Run the Project

Open **two terminals** in the project folder.

### Terminal 1 – Start JSON Server

```bash
npm run server
```

The API will be available at:

http://localhost:3001/students

### Terminal 2 – Start React

```bash
npm start
```

Open http://localhost:3000 in your browser.

## Features

- Add a student
- View all students
- Edit student details
- Delete a student
- View individual student details
- Store student data using JSON Server

## Student Fields

- Name
- Section
- Marks
- Grade

## Important

After adding, editing, or deleting a student, click **Load Students** to refresh the list.

This project intentionally loads data manually without using `useEffect`.

## Technologies Used

- React
- JavaScript
- HTML and CSS
- Fetch API
- JSON Server

## GitHub Repository

https://github.com/DeeptiBaghel-hub/student-result-app

## GitHub Pages

The React frontend can be deployed using GitHub Pages.

Note: JSON Server runs locally and is not hosted by GitHub Pages. Online CRUD functionality requires a separately deployed backend.
