# Simple Student App Using React

Assignment 2 of the Lenovo LEAP Full Stack Web Development internship (Milestone 4).

## Objective and description

The objective is to learn the basics of building user interfaces with React: components, state and dynamic lists. The app is a simple student management page where you can see, add and delete student records.

## Features

- Shows a list of students with name, age and course
- Adds a new student using a form with validation
- Deletes a student from the list

## Technologies used

- **React.js:** components and state
- **JavaScript and JSX:** app logic and layout
- **HTML and CSS:** page structure and design
- **Vite:** runs and builds the app

## Screenshots

### Student list

The table shows each student's name, age and course. The heading shows the total number of students, and each row has a Delete button.

![Student list with the add student form](screenshots/student-list.png)

### Form validation

If a field is empty or the age is not valid, the form shows an error and the student is not added.

![Error message in the add student form](screenshots/form-validation.png)

## Project links

- **Live app:** https://eclipseworks23.github.io/web-development/student-app/
- **Code:** https://github.com/eclipseworks23/web-development/tree/main/student-app

## Components

- `App.jsx`: stores the students in state and passes data to the other components
- `StudentForm.jsx`: the form to add a student
- `StudentList.jsx`: the table of students with delete buttons

## How to run

1. Install Node.js 22 or newer.
2. Run `npm install` in this folder.
3. Run `npm run dev` and open the link shown in the terminal.

## Conclusion

This project shows how a React app is split into small components, how data is passed with props, and how the page updates by itself when the state changes. The list is kept in React state, so it goes back to the sample students when the page is refreshed.
