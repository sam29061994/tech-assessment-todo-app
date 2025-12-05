import { format } from 'date-fns';
import { Pencil, Trash2, Calendar } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Checkbox } from '@/components/ui/checkbox';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { cn } from '@/lib/utils';
import type { Todo, Category } from '@/types';

interface TodoItemProps {
  todo: Todo;
  category?: Category;
  onToggle: () => void;
  onEdit: () => void;
  onDelete: () => void;
}

export function TodoItem({
  todo,
  category,
  onToggle,
  onEdit,
  onDelete,
}: TodoItemProps) {
  return (
    <Card className={cn('transition-opacity', todo.completed && 'opacity-60')}>
      <CardContent className="flex items-start gap-4 p-4">
        <Checkbox
          checked={todo.completed}
          onCheckedChange={onToggle}
          className="mt-1"
        />
        <div className="flex-1 min-w-0">
          <div className="flex items-start justify-between gap-2">
            <div className="flex-1">
              <h3
                className={cn(
                  'font-medium',
                  todo.completed && 'line-through text-muted-foreground'
                )}
              >
                {todo.title}
              </h3>
              {todo.description && (
                <p className="text-sm text-muted-foreground mt-1">
                  {todo.description}
                </p>
              )}
            </div>
            <div className="flex items-center gap-1">
              <Button variant="ghost" size="icon" onClick={onEdit}>
                <Pencil className="h-4 w-4" />
              </Button>
              <Button variant="ghost" size="icon" onClick={onDelete}>
                <Trash2 className="h-4 w-4 text-destructive" />
              </Button>
            </div>
          </div>

          <div className="flex items-center gap-2 mt-2 flex-wrap">
            {category && (
              <Badge
                variant="secondary"
                style={{
                  backgroundColor: category.color,
                  color: '#fff',
                }}
              >
                {category.name}
              </Badge>
            )}
            {todo.dueDate && (
              <div className="flex items-center gap-1 text-xs text-muted-foreground">
                <Calendar className="h-3 w-3" />
                <span>{format(new Date(todo.dueDate), 'MMM d, yyyy')}</span>
              </div>
            )}
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
