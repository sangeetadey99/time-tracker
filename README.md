# Time Tracker App

A simple web-based **Time Tracker** application to log daily activities and track time spent. Built using **HTML, CSS, JavaScript**, and **Firebase**.

---

## Project Structure

Time-Tracker  
├── scripts  
│ ├── app.js  
│ ├── auth.js  
│ └── firebase-config.js  
├── styles  
│ └── style.css  
├── dashboard.html  
├── index.html  
├── login  
└── README.md  

---

## Features

- **User Authentication**  
  - Sign up with Email/Password  
  - Login and logout functionality  

- **Activity Tracker**  
  - Select date and add activities  
  - Track duration in minutes  
  - Display total remaining time per day (max 24 hours)  

- **Firebase Integration**  
  - **Authentication** for users  
  - **Firestore** database to store activities per user  

- **Responsive UI**  
  - Simple HTML/CSS layout

---

## Technologies Used

- **HTML5 & CSS3** – Frontend structure and styling  
- **JavaScript (ES5/ES6)** – App logic  
- **Firebase v8 CDN** – Backend services  
  - Authentication  
  - Firestore database

---

## Setup Instructions

1. **Clone or Download the Project**  

```bash
git clone <repo-url>
cd time-tracker
```

2. Open in a Local Server  
Use VS Code Live Server:
```bash
http://127.0.0.1:5500
```

3. Open index.html in the browser and start using the app.  



## Usage
- Go to Login Page  
- Sign up a new account or login with existing credentials  
- Go to Dashboard  
- Select a date, add activities, and track your daily time  
- Maximum allowed time per day: 1440 minutes (24 hours)  
