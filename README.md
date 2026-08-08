# ⚡ Apex Workspace — Global State & UI Polish

A scalable React task management dashboard built with **Vite** and **Zustand**. This project demonstrates centralized global state management without prop-drilling, non-blocking skeleton shimmer states during async data fetching, zero-data empty states, and dynamic toast notifications.

---

## Tech Stack & Dependencies

* **Frontend Framework:** React 18+ (Vite)
* **Global State Management:** Zustand
* **Styling:** Modern CSS3 (Variables, Flexbox, Keyframe Animations)
* **Backend Runtime:** Node.js + Express API

**Live Demo:** https://6a76f1243bceeeebb5c199e5--beautiful-pony-f2b66b.netlify.app/

---

## Features & Architecture

* **Centralized Store (`useAppStore.js`):** Manages user authentication tokens, active task lists, loading states, and toast triggers in one global store.
* **Zero Prop-Drilling:** `TaskDashboard` and `LoginForm` consume state and actions directly from the Zustand hook.
* **Skeleton Shimmer Loading:** Non-blocking placeholder cards animate while waiting for backend response payloads.
* **Empty State Handling:** Descriptive fallback UI displayed when task data returns empty.
* **Global Toast System:** Timed status banners for success and error handling across all features.

---

## 📂 Directory Structure

```text
NeuroFive/
├── node_modules/
├── src/
│   ├── components/
│   │   ├── LoginForm.jsx      # Authentication input view
│   │   ├── TaskDashboard.jsx  # Main workspace & task list
│   │   └── UIStates.jsx       # Skeleton Loader & Empty State components
│   ├── store/
│   │   └── useAppStore.js     # Global Zustand store (Auth + Tasks + Toast)
│   ├── App.jsx                # Root view router & toast wrapper
│   ├── index.css              # Glassmorphism dark theme & animations
│   └── main.jsx               # React DOM entry point
├── index.html                 # Root HTML template
├── package.json               # Dependencies & scripts
├── server.js                  # Backend REST API
└── vite.config.js             # Vite plugin configuration
