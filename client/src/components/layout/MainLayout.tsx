import type { ReactNode } from 'react';
import { Header } from './Header';
import { Sidebar } from './Sidebar';

interface MainLayoutProps {
  children: ReactNode;
  onNewTodo: () => void;
  onNewCategory: () => void;
}

export function MainLayout({ children, onNewTodo, onNewCategory }: MainLayoutProps) {
  return (
    <div className="flex h-screen flex-col">
      <Header onNewTodo={onNewTodo} />
      <div className="flex flex-1 overflow-hidden">
        <Sidebar onNewCategory={onNewCategory} />
        <main className="flex-1 overflow-auto p-6">
          {children}
        </main>
      </div>
    </div>
  );
}
