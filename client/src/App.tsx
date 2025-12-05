import { useState } from 'react';
import { MainLayout } from '@/components/layout/MainLayout';
import { TodoList } from '@/components/todos/TodoList';
import { TodoForm } from '@/components/todos/TodoForm';
import { CategoryForm } from '@/components/categories/CategoryForm';
import type { Todo } from '@/types';

function App() {
  const [todoFormOpen, setTodoFormOpen] = useState(false);
  const [categoryFormOpen, setCategoryFormOpen] = useState(false);
  const [editingTodo, setEditingTodo] = useState<Todo | null>(null);

  const handleNewTodo = () => {
    setEditingTodo(null);
    setTodoFormOpen(true);
  };

  const handleEditTodo = (todo: Todo) => {
    setEditingTodo(todo);
    setTodoFormOpen(true);
  };

  const handleTodoFormClose = (open: boolean) => {
    setTodoFormOpen(open);
    if (!open) {
      setEditingTodo(null);
    }
  };

  return (
    <MainLayout
      onNewTodo={handleNewTodo}
      onNewCategory={() => setCategoryFormOpen(true)}
    >
      <TodoList onEditTodo={handleEditTodo} />

      <TodoForm
        open={todoFormOpen}
        onOpenChange={handleTodoFormClose}
        editTodo={editingTodo}
      />

      <CategoryForm
        open={categoryFormOpen}
        onOpenChange={setCategoryFormOpen}
      />
    </MainLayout>
  );
}

export default App;
