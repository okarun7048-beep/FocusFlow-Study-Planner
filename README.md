# FocusFlow — Study Planner

FocusFlow is a small, responsive study-planning web app. It helps learners organize tasks and run a simple focus session timer.

## Features

- Add tasks and assign a subject.
- Mark tasks as complete or incomplete.
- Filter tasks by all, to do, and completed.
- Delete tasks.
- View task counts.
- Use a 25-minute focus timer with pause, resume, and reset.
- Saves tasks in the browser using `localStorage`; no account or server is needed.
- Responsive layout for phones and desktop screens.

## Run locally

1. Download or clone this repository.
2. Open `index.html` in a modern browser.
3. Add a task to get started.

No build tools or dependencies are required. Google Fonts are loaded from the web; system fonts are used if unavailable.

## Privacy

Tasks are stored in the browser on the device where the app is used. They are not sent to a server. Clearing browser site data may remove saved tasks.

## Project structure

- `index.html` — page structure
- `style.css` — responsive styling
- `script.js` — task management and timer logic

## Future improvements

Possible next steps include task due dates, export/import, keyboard shortcuts, and optional cloud sync.

## License

This project is released under the MIT License. See `LICENSE`.
