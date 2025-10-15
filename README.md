# 🚀 Fitness Planner

## 🧭 Overview
**Fitness Planner** helps users track daily nutrition and health goals. Users can log meals, view nutrient details (calories, protein, carbs, fats), and explore historical data to monitor progress. Secure login and personalized profiles provide tailored calorie recommendations based on user data and activity levels.

🧑‍💻 This project was developed as part of a university course in collaboration with three other team members. It focuses on applying software design principles, API integration, and UI development using **React** and **Firebase**.

---

## ✨ Features
- **Food Search & Logging** – Add meals with accurate nutritional info via FatSecret API.  
- **Nutrition Breakdown** – View calories, macronutrients, and vitamins/minerals.  
- **Daily Tracking & History** – Review intake and trends over time.  
- **User Profiles & Login** – Save personal data, preferences, and goals.  
- **Calorie Recommendations** – Personalized intake suggestions.  

**Planned:**  
- BMI calculation and exercise tracking (calories burned).

---

## 📈 Progress
**✅ Completed:**  
Framework setup, layout, FatSecret API integration, secure login, vitamins/minerals data, calorie recommendations, and daily log/history.  

**🔲 Upcoming:**  
BMI, goal enhancements, and exercise tracking.

---

## 🧰 Tech Stack
- **Frontend:** React, Vite  
- **Backend & Auth:** Firebase  
- **APIs:** FatSecret API, Edamam (future extension)  
- **Styling:** CSS  
- **Libraries:** React Modal, React Progress Bar, React Circular Progressbar  

---

## 📂 Project Structure

### `src/api`
- **apiConfig.js** – API URLs, keys, endpoints.  
- **apiFatSecret.js** – Handles FatSecret requests and token storage in Firebase.  

### `src/firebase`
- **firebaseConfig.js** – Firebase setup.  
- **firebaseModel.js** – Handles authentication and database operations.  

### `src/presenters`
Connect app logic to views (e.g., `dashboardPresenter.jsx`, `searchPresenter.jsx`, `profilePresenter.jsx`).  
Each presenter manages UI logic for its paired view.  

### `src/views`
React components for all UI screens: Dashboard, Goals, Profile, History, Search, Welcome, etc.  
Includes visual components like `nutritionCardView.jsx` for nutrient data and progress indicators.  

### Root Files
- **fitnessModel.js** – Core model for user data and food tracking.  
- **resolvePromise.js** – Handles loading/error states.  
- **root.jsx** – App routing.  
- **utilities.js** – Nutrient summaries and helper functions.  
- **styles.css** – Global styling.  

---

## ⚙️ Running the App

### 🌐 Live Demo  
[https://fitness-planer-744b3.web.app/#/welcome](https://fitness-planer-744b3.web.app/#/welcome)

### 🧩 Local Setup
```bash
npm install
npm run dev