import { Trash2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import type { Category } from '@/types';

interface CategoryItemProps {
  category: Category;
  isSelected: boolean;
  onSelect: () => void;
  onDelete: () => void;
}

export function CategoryItem({
  category,
  isSelected,
  onSelect,
  onDelete,
}: CategoryItemProps) {
  return (
    <div
      className={cn(
        'group flex items-center justify-between rounded-md px-3 py-2 cursor-pointer transition-colors',
        isSelected
          ? 'bg-primary text-primary-foreground'
          : 'hover:bg-muted'
      )}
      onClick={onSelect}
    >
      <div className="flex items-center gap-2">
        <div
          className="h-3 w-3 rounded-full"
          style={{ backgroundColor: category.color }}
        />
        <span className="text-sm font-medium">{category.name}</span>
      </div>
      <Button
        variant="ghost"
        size="icon"
        className={cn(
          'h-6 w-6 opacity-0 group-hover:opacity-100 transition-opacity',
          isSelected && 'text-primary-foreground hover:text-primary-foreground'
        )}
        onClick={(e) => {
          e.stopPropagation();
          onDelete();
        }}
      >
        <Trash2 className="h-3 w-3" />
      </Button>
    </div>
  );
}
