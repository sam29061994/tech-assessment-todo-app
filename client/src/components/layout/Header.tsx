import { Plus } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface HeaderProps {
  onNewTodo: () => void;
}

export function Header({ onNewTodo }: HeaderProps) {
  return (
    <header className="border-b bg-card px-6 py-4">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold">Todo App</h1>
          <p className="text-sm text-muted-foreground">
            Manage your tasks efficiently
          </p>
        </div>
        <Button onClick={onNewTodo}>
          <Plus className="mr-2 h-4 w-4" />
          New Todo
        </Button>
      </div>
    </header>
  );
}
