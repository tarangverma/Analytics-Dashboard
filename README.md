# Analytics Dashboard

This project is a modern, single-page administrative dashboard built from scratch to manage a list of users and provide simple analytics. It demonstrates professional-grade frontend development principles, including clean architecture, complex state management, data fetching with caching, and responsive design.

## Features

* **User List Page (`/users`):** Displays a paginated and sortable table of users.
    * Client-side filtering by **Name** (debounced text search) and **Status**.
    * Client-side pagination (5 items per page).
* **User Details Page (`/users/:id`):** Shows a user profile card and activity summary.
    * Includes a modal for **editing** the user's name and status.
* **Analytics Overview Page (`/analytics`):** Simple charts displaying key metrics.
    * **User Signup Trend** (Bar Chart) and **Active vs. Inactive Users** (Pie Chart).
* **Responsive UI:** Mobile and tablet-friendly design.
* **Bonus Features:** Implemented to showcase best practices.
    * Dark Mode Toggle (Planned/Easy to integrate with Tailwind setup).
    * **Skeleton Loaders** for a smooth loading experience.
    * Form validation using **Zod/React Hook Form**.
    * Code splitting

---

## 🛠️ Tech Stack & Libraries Used

This project was built using a modern, efficient, and robust set of technologies:

| Category | Technology | Purpose |
| :--- | :--- | :--- |
| **Framework** | **React** (via Vite) | Fast, modern frontend framework. |
| **Language** | **TypeScript** | Static typing for improved scalability and fewer runtime errors. |
| **Styling** | **Tailwind CSS** | Utility-first CSS framework for rapid, consistent styling. |
| **State Management** | **Zustand** | Minimalist, fast, and scalable client-state management library. |
| **Data Fetching** | **TanStack Query** (React Query) | Server-state management, handling caching, synchronization, and retry logic. |
| **Routing** | **React Router DOM v6** | Declarative navigation and URL management. |
| **Forms & Validation** | **React Hook Form & Zod** | High-performance, un-opinionated form management with schema validation. |
| **Charts** | **Recharts** | Simple, composed charting library built with React and D3. |

---

## ⚙️ How to Run the Project

Follow these steps to get the dashboard running on your local machine.

### Prerequisites

You need **Node.js** and **npm** (or yarn/pnpm) installed.

### Installation Steps

1.  **Clone the Repository:**
    ```bash
    git clone [Your Repository URL Here]
    cd user-dashboard
    ```

2.  **Install Dependencies:**
    ```bash
    npm install
    # or
    yarn install
    ```

3.  **Run the Development Server:**
    ```bash
    npm run dev
    # or
    yarn dev
    ```

4.  **Access the Dashboard:**
    Open your browser and navigate to the address shown in your terminal (usually `http://localhost:5173`).

---

## 🏗️ Architecture Choices

The project structure and architectural decisions were made to ensure **maintainability, testability, and scalability**.

### 1. Component Structure

The project uses a clear feature/domain-driven structure:

* `src/components/ui/`: Contains highly **reusable, atomic UI components** (e.g., `Button`, `Table`, `Modal`, `TableSkeleton`). These are decoupled from application logic.
* `src/pages/`: Contains the main **route-level components** (`UsersPage`, `AnalyticsPage`). They handle data fetching and compose the UI components.

### 2. Mock Data & Services Layer

A dedicated **`src/services/`** layer (`api.ts`) simulates the backend API.

* It uses a static JSON array (`mockData.ts`) but wraps it in `async` functions with simulated network delays (`delay(500)`).
* This separation makes it easy to switch from mock data to a real backend (e.g., using Axios or Fetch) without modifying any page or component logic.

### 3. State Management Strategy (Hybrid Approach)

We employed a hybrid state strategy for optimal performance:

1.  **Server State (React Query):** Used for fetching the **initial User List**. React Query handles the loading status, caching, and error states.
2.  **Global Client State (Zustand):** Used for **local, temporary client updates** (e.g., updating a user's status after editing them in the modal). This ensures the UI updates instantly after a client-side action without triggering a full data refetch.
3.  **Local State (React `useState`):** Used for UI controls like `search`, `statusFilter`, and `pagination` within the `UsersPage`.

### 4. Form Management

The **Edit User Modal** uses **React Hook Form** for efficient input management and **Zod** for schema validation. This provides robust error handling and type safety, satisfying the TypeScript requirements.
