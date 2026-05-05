# Employee Management Services (EMS)

A simple Employee Management System built with **Vue.js**, **Axios**, **Bootstrap**, and **MockAPI**.  
This project demonstrates CRUD operations (Create, Read, Update, Delete) with a responsive UI.

---

## Features
- Add new employees
- View employee list in a table
- Update employee details
- Delete employees
- Dashboard with stats:
  - Total Employees
  - Total Payroll
  - Departments with employee counts
- Responsive design using Bootstrap

---

## Tech Stack
- **Vue.js 3** (frontend framework)
- **Axios** (HTTP requests)
- **Bootstrap 5** (styling)
- **MockAPI** (fake backend for employee data)

---

## Project Structure
ems-app/
│
├── public/              # index.html
├── src/
│   ├── components/      # Vue components
│   │   ├── HeaderBar.vue
│   │   ├── EmployeeForm.vue
│   │   ├── EmployeeTable.vue
│   │   ├── StatsCard.vue
│   │   └── SearchBar.vue (optional)
│   ├── services/
│   │   └── api.js       # Axios API layer
│   ├── App.vue          # Main component
│   ├── main.js          # Entry point
│   └── style.css        # Custom styles
├── package.json
└── README.md

Code

---

## Setup Instructions

Clone the repository
   ```bash
   git clone https://github.com/<your-username>/ems-app.git
   cd ems-app
Install dependencies

bash
npm install
Run the development server

bash
npm run serve
Open in browser:

Code
http://localhost:8080

# User Interface
![ui image](".\screenshots\ui interface.png")
# Demonstration
![demo1](".\screenshots\demo 1.png")
![demo2](".\screenshots\demo 2.png")