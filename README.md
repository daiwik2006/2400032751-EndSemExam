# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Babel](https://babeljs.io/) (or [oxc](https://oxc.rs) when used in [rolldown-vite](https://vite.dev/guide/rolldown)) for Fast Refresh
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/) for Fast Refresh

## React Compiler

The React Compiler is currently not compatible with SWC. See [this issue](https://github.com/vitejs/vite-plugin-react/issues/428) for tracking the progress.

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.

## Student Attendance Tracker

This project includes a simple Student Attendance Tracker implemented in `src/App.jsx`.

- Features:
	- Mark individual students as Present or Absent using buttons
	- Attendance state is managed with React's `useReducer` hook
	- Reset all statuses to Unknown
	- Final attendance displayed in a table

### Run locally

Install dependencies and start the dev server:

```powershell
cd endsemskillexam
npm install
npm run dev
```

Open the URL printed by Vite (usually `http://localhost:5173`) to view the tracker.
"# 2400032751-EndSemExam" 
