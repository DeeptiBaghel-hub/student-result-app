# Student Result Management System

A beginner-friendly React CRUD project using `useState`, Fetch API and JSON Server.

## Requirements

- Node.js and npm
- VS Code (recommended)

## Install dependencies

Open a terminal inside this project folder and run:

```bash
npm install
```

This installs the packages listed in `package.json`. The `node_modules` folder is created automatically and is not included in this ZIP.

## Run the project

Open **two terminals** in the project folder.

Terminal 1 - start JSON Server:

```bash
npm run server
```

The API will be available at `http://localhost:3001/students`.

Terminal 2 - start React:

```bash
npm start
```

Open `http://localhost:3000` in your browser.

## Features

- Add a student
- Load and view students
- Edit a student
- Delete a student
- View one student's details

Student fields: name, section, marks and grade.

## Important

After adding, editing or deleting a student, click **Load Students** to refresh the list. This is intentional for the assignment: data is loaded manually, without `useEffect`.

## Push to GitHub

Create an empty repository on GitHub. Then, from this project folder, run:

```bash
git init
git add .
git commit -m "Add student result management app"
git branch -M main
git remote add origin https://github.com/YOUR-USERNAME/student-result-app.git
git push -u origin main
```

Replace `YOUR-USERNAME` with your GitHub username.
