# Task Management Client App

Frontend client application for the Task Management App built with **React v18**, **TypeScript**, and **Microsoft Fluent UI v9** (`@fluentui/react-components`), designed to integrate seamlessly with the Azure Functions v4 & Cosmos DB backend service.

---

## Features & Acceptance Criteria Met

### Part 1: Task Management App
- **Table & List View**: Displays all task metadata (Title, Description, Status, Priority, Due Date, Tags, and Actions).
- **Debounced Search**: Optimized search input with automatic 400ms debounce to prevent rate-limit spikes on Azure Cosmos DB.
- **Filters & Sorting**: Filter by Status (*To Do, In Progress, Completed*) and Priority (*Low, Medium, High*), and sort by date, priority, or title.
- **Quick Status Changer**: Change task status directly from the table with optimistic UI updates.
- **Form Dialog (Add & Edit)**: Key-based modal dialog for creating and updating tasks with comprehensive validation.
- **Overdue Detection**: Visual indicators and warning tooltips for lapsed uncompleted tasks.
- **Resilient Error State**: In-table error state with a dedicated "Coba Lagi" (Retry) action.
- **Pagination**: Server-side pagination controls with customizable page sizes (10, 20, 50).
- **Destructive Action Confirmation**: Confirmation modal before deleting any task.

### Part 2: Customizable Dynamic Form Builder
- **Interactive Form Builder**: Drag-and-drop form designer powered by `@dnd-kit/core` and `@dnd-kit/sortable`, inspired by `demo.bpmn.io/form`.
- **4 Field Types Supported**: Text, Date, Date and Time, Email with full Microsoft Fluent UI input controls.
- **Multi-column Layout**: Up to 2 columns per row with automatic positioning and row grouping.
- **Properties Panel**: Contextual inspector to configure field labels, database keys, types, rows, columns, and required constraints.
- **Full Backend Persistence**: Seamless sync with Azure Functions (`GET /GetFormSettings`, `POST /SaveFormSettings`) and Azure Cosmos DB.
- **Dynamic Task Form Integration**: Custom fields dynamically rendered in the Add/Edit Task modal with required & email format validation.
- **Dynamic Table Columns**: Active custom fields automatically display as dedicated columns in the Task Table.
- **URL Hash Navigation**: Persistent navigation between `#tasks` and `#settings` tabs via Fluent UI `TabList` and `window.location.hash`.

---

## Tech Stack

- **Framework**: React v18.3.1
- **Language**: TypeScript
- **Bundler**: Vite
- **UI Design System**: Microsoft Fluent UI v9 (`@fluentui/react-components`, `@fluentui/react-icons`)
- **HTTP Client**: Axios with custom interceptors and `ApiError` mapping
- **Architecture**: Domain-driven component separation (`layout`, `common`, `tasks`, `views`, `api`, `types`)

---

## Prerequisites

- **Node.js**: v18.x or v20.x
- **Backend API**: The backend service (`kitameraki-be-test`) running locally at `http://localhost:7071/api`.

---

## Getting Started Locally

### 1. Clone & Install Dependencies

```bash
git clone <your-repository-url>
cd kitameraki-fe-test
npm install
```

### 2. Configure Environment Variables

Copy the example environment file:

```bash
# On Linux / macOS / Git Bash
cp .env.example .env

# On Windows PowerShell
Copy-Item .env.example .env
```

Ensure `.env` matches your local backend setup:

```env
VITE_API_BASE_URL=http://localhost:7071/api
VITE_DEFAULT_ORG_ID=d3b07384-d113-46c1-a9c1-236b28900a01
```

### 3. Run Development Server

```bash
npm run dev
```

The application will be accessible at `http://localhost:5173`.

---

## Available Scripts

- `npm run dev`: Starts the local development server with Vite HMR.
- `npm run build`: Type-checks with `tsc` and builds production-optimized assets into `dist/`.
- `npm run lint`: Runs ESLint across the codebase to ensure code quality.
- `npm run preview`: Locally previews the production build.
