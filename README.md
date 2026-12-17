# Taskflow — To-Do App

A simple, responsive to-do list built with vanilla HTML, CSS and JavaScript.

## Features

- Add, edit, complete and delete tasks
- Filter tasks by All, Active and Completed
- Clear all completed tasks
- Live task counts
- Automatic persistence with browser `localStorage`
- Responsive layout for desktop and mobile

## Run locally

No build tools or dependencies are required.

1. Clone or download this repository.
2. Open `index.html` in your browser.

For a local development server, run:

```bash
python -m http.server 5500
```

Then visit <http://localhost:5500>.

## Project structure

```text
index.html
styles.css
app.js
README.md
```

## Data storage

Tasks are stored in the browser's local storage on the current device and browser. They are not synced between devices.