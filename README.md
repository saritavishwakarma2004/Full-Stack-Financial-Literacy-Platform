# FinanceLearn - Test Your Financial Knowledge 🚀

**FinanceLearn** is an interactive web-based financial literacy platform designed to help users (especially college students) learn and test their knowledge of core financial concepts. The project features a responsive dashboard, dynamic progress tracking, and an engaging quiz system.

## ✨ Features

- **User Authentication (Local Session Management):** Secure registration and login flows using `localStorage` to persist user-specific data.
- **Dynamic Analytics Dashboard:** - **Score Trends:** Visualizes the last 6 quiz performances using an animated line chart powered by **Chart.js**.
  - **Category Performance:** Displays quiz distribution breakdowns using a custom CSS `conic-gradient` donut chart.
- **Interactive Quiz Engine:** Features multi-category quiz pools (Banking, Investment, Insurance, Loans) with active countdown timers (45s per question) and instant score evaluation.
- **Progress Tracking:** Real-time updates to user profiles, completion stats, overall progress bars, and conditionally rendered achievement badges.
- **Clean UI/UX:** Fully responsive layout designed with modern CSS grid/flexbox systems and FontAwesome iconography.

## 🛠️ Tech Stack Used

- **Frontend:** HTML5, CSS3 (Modern Flexbox & Grid, Conic-Gradients)
- **Scripting & Logic:** Vanilla JavaScript (ES6+)
- **Data Visualization:** Chart.js Library (via CDN)
- **Icons:** FontAwesome v6.4.0
- **Data Storage:** Browser LocalStorage (for simulating multi-user environments without a complex backend)

## 📁 Project Structure

```text
├── index.html          # Main Dashboard & Performance Analytics Page
├── quiz.html           # Interactive Quiz Interface
├── script.js           # Core Dashboard Logic, Analytics, and Auth Handlers
├── quiz-engine.js      # Quiz State Machine, Timers, and Score Management
└── style.css           # Global Stylesheets & Responsive Modals Layout
