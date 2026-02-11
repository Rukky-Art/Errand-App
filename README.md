# Errand Submission App

A modern, user-friendly React application to submit, view, and manage errands. This app uses **localStorage** to persist data and features a polished UI with a warm, rich color palette.

---

## Features

- Submit errands with a **title** and **description**  
- Automatically record the **creation timestamp**  
- **Delete** individual errands  
- **Clear all errands** at once  
- Data persistence using **localStorage**  
- Modern, centered form with a **warm, rich design**  
- Responsive and intuitive UI  

---

## Folder Structure

RUKAYAT'ERRAND APP/
├── public/
├── src/
│ ├── components/
│ │ ├── ErrandForm.jsx
│ │ ├── ErrandList.jsx
│ │ └── Errands.jsx
│ ├── App.jsx
│ └── index.js
├── package.json
└── README.md


---

## Styling

- **Form**: centered card with warm cream background (`#fffaf5`) on a rich saddlebrown page background  
- **Inputs**: full-width, rounded corners, subtle focus states  
- **Buttons**: warm brown primary, hover and active feedback  
- **Errand cards**: left-aligned title + description, right-aligned timestamp + delete button, soft shadows, modern gradient  
- **Responsive**: fully responsive and visually clean  

---

## Technologies

- React (Functional Components & Hooks — `useState` and `useEffect`)  
- CSS Flexbox  
- localStorage for persistence  

---

## Installation

1. Clone the repository:

```bash
git clone https://github.com/Rukky-Art/Errand-App.git
Navigate into the project folder:
cd Errand-App
Install dependencies:
npm install
Start the development server:
npm start
The app should open in your browser at http://localhost:3000.

Future Enhancements / More Tasks

If given more time, the following features could be added:

Functionality enhancements:

Add due dates and reminders/notifications for each errand

Allow editing errands inline without opening a separate form

Add categories or tags (e.g., Personal, Work, Urgent) with color-coding

Include search and filter to quickly find specific errands

Include recurring errands (daily, weekly, monthly)

Persistence & multi-device support:

Use backend storage instead of localStorage, so data syncs across devices

Add user authentication (login/signup) to save user-specific errands

UI/UX Improvements:

Drag-and-drop sorting for errands

Animations/micro-interactions for adding, deleting, or completing errands

Theme support (dark mode/light mode)

Analytics dashboard showing completed vs pending errands

License

This project is open-source and free to use.

Author: Rukky-Art(Akorede Rukayat Toluwanimi)