# Todo Application

A full-stack todo application with category management. Built with Node.js/Express.js backend and React/Redux Toolkit frontend, using TypeScript throughout.

## Features

- Create, edit, and delete todo items with title, description, and due date
- Organize todos with categories (color-coded)
- View todos in list view or grouped by category
- Mark todos as complete/incomplete
- Filter todos by completion status (All, Active, Completed)
- Sort todos by due date or creation date
- Create and manage categories
- Responsive UI with shadcn/ui components

## Tech Stack

### Backend
- Node.js with Express.js
- TypeScript
- Zod for validation
- In-memory database (Map-based storage)

### Frontend
- React 19 with Vite
- Redux Toolkit with RTK Query
- Tailwind CSS v4
- shadcn/ui components
- TypeScript

## Getting Started

### Prerequisites

- Node.js (v18 or higher)
- pnpm (recommended) or npm

### Installation

1. Clone the repository:
```bash
git clone https://github.com/sam29061994/tech-assessment-todo-app.git
cd tech-assessment-todo-app
```

2. Install server dependencies:
```bash
cd server
pnpm install
```

3. Install client dependencies:
```bash
cd ../client
pnpm install
```

### Running the Application

1. Start the server (runs on port 3000):
```bash
cd server
pnpm run dev
```

2. In a new terminal, start the client development server (runs on port 5173):
```bash
cd client
pnpm run dev
```

3. Open your browser and navigate to `http://localhost:5173`

### Building for Production

Server:
```bash
cd server
pnpm run build
pnpm start
```

Client:
```bash
cd client
pnpm run build
pnpm run preview
```

## API Endpoints

### Todos

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/todos` | List all todos (supports filtering and sorting) |
| GET | `/api/todos/:id` | Get a single todo |
| POST | `/api/todos` | Create a new todo |
| PATCH | `/api/todos/:id` | Update a todo |
| DELETE | `/api/todos/:id` | Delete a todo |
| PATCH | `/api/todos/:id/toggle` | Toggle todo completion |

Query parameters for GET `/api/todos`:
- `completed`: Filter by status (`all`, `active`, `completed`)
- `categoryId`: Filter by category UUID
- `sortBy`: Sort field (`dueDate`, `createdAt`)
- `sortOrder`: Sort direction (`asc`, `desc`)

### Categories

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/categories` | List all categories |
| GET | `/api/categories/:id` | Get a single category |
| POST | `/api/categories` | Create a new category |
| PATCH | `/api/categories/:id` | Update a category |
| DELETE | `/api/categories/:id` | Delete a category |

## Project Structure

- `server/` - Express.js API (controllers, services, routes, validators)
- `client/` - React frontend (components, Redux store, RTK Query)

## Data Models

### Todo
```typescript
{
  id: string;
  title: string;
  description: string;
  dueDate: string | null;
  categoryId: string | null;
  completed: boolean;
  createdAt: string;
  updatedAt: string;
}
```

### Category
```typescript
{
  id: string;
  name: string;
  color: string; // Hex color code
  createdAt: string;
  updatedAt: string;
}
```
