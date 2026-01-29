# DataFlow Analytics Dashboard

A professional analytics interface for monitoring system performance and user metrics. Built with a focus on clean architecture, type safety, and modern UI patterns.

## 🚀 Project Overview
This dashboard allows users to monitor real-time activity metrics through interactive charts and dynamic filtering. It is built to demonstrate a scalable frontend structure using industry-standard libraries.

**🔗 Live Demo:** https://dataflow-analytics-dashboard.netlify.app/

## 🛠 Tech Stack
*   **React 19 (Vite)**: Core framework for UI.
*   **TypeScript**: Static typing for data metrics and components.
*   **Shadcn UI**: Component library for triggers, menus, and layout.
*   **TanStack Query (React Query) v5**: Server-state management and background data fetching.
*   **Recharts**: Data visualization for usage and performance metrics.
*   **Tailwind CSS v4**: Utility-first styling with modern CSS variables.

## ✨ Implemented Features
*   **Skeleton Loading**: Custom pulse loading states for each chart and metric card to improve perceived performance.
*   **LocalStorage Persistence**: Automatically saves and restores the **Time Range** selection and **Sidebar** state.
*   **Global Error Handling**: Integration of a React `ErrorBoundary` to catch runtime errors and provide a recovery path.
*   **Centralized Data Source**: Uses a dedicated mock JSON data layer (`src/services/mocks/dashboardData.json`) for easy API integration.
*   **Responsive Design**: A fluid layout that adjusts between desktop and mobile views.

## ⚙️ Setup Instructions
1.  **Clone the repository**
2.  **Install dependencies**:
    ```bash
    npm install
    ```
3.  **Run locally**:
    ```bash
    npm run dev
    ```
4.  **Access App**: Open `http://localhost:5173`

## 🧠 Key Decisions
*   **React Query**: Chosen over manual `useEffect` fetching to handle caching, loading states, and automatic refetching.
*   **Shadcn UI integration**: Used standard accessible primitives to ensure the app meets professional usability requirements.
*   **Modular Architecture**: Separated the dashboard into feature-specific components (`UniqueLoginsChart`, etc.) for better maintainability.

## ⏱ Time Spent
**~4 Hours** (Total development time including setup, component construction, and feature implementation).
