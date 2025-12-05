import { Plus, FolderOpen } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';
import { CategoryList } from '@/components/categories/CategoryList';

interface SidebarProps {
  onNewCategory: () => void;
}

export function Sidebar({ onNewCategory }: SidebarProps) {
  return (
    <aside className="w-64 border-r bg-card p-4">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <FolderOpen className="h-5 w-5" />
          <h2 className="font-semibold">Categories</h2>
        </div>
        <Button variant="ghost" size="icon" onClick={onNewCategory}>
          <Plus className="h-4 w-4" />
        </Button>
      </div>
      <Separator className="mb-4" />
      <CategoryList />
    </aside>
  );
}
