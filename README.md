# FinVantage Enterprise Finance Planner

FinVantage is a React and TypeScript finance planning dashboard for budgeting, expenses, goals, and financial reporting. It is built as an enterprise-style personal finance prototype with reusable layouts, charts, tables, and state management.

## Features

- Budget, expense, goal, and report views
- Dashboard cards for financial KPIs
- Expense table and modal workflow
- Budget-vs-actual and expense distribution charts
- Centralized finance context and reducer

## Tech Stack

**Frontend:** React, TypeScript, Vite  
**Routing:** React Router  
**Charts:** Recharts  
**UI:** Lucide React, modular layouts and cards  
**State:** React context and reducer pattern

## Local Setup

```bash
npm install
cp .env.example .env.local
npm run dev
```

`GEMINI_API_KEY` is optional unless AI-driven finance insights are added.

## Scripts

- `npm run dev` - start the Vite dev server
- `npm run build` - build for production
- `npm run preview` - preview the production build

## Portfolio Note

This project demonstrates dashboard engineering, financial data modeling, reusable UI architecture, and React state management.
