import { ArrowUp, ArrowDown } from 'lucide-react';
import { useAppDispatch, useAppSelector } from '@/app/hooks';
import { setSortBy, toggleSortOrder } from '@/features/filters/filtersSlice';
import { Button } from '@/components/ui/button';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import type { SortBy } from '@/types';

export function TodoSortControls() {
  const dispatch = useAppDispatch();
  const sortBy = useAppSelector((state) => state.filters.sortBy);
  const sortOrder = useAppSelector((state) => state.filters.sortOrder);

  return (
    <div className="flex items-center gap-2">
      <span className="text-sm text-muted-foreground">Sort by:</span>
      <Select
        value={sortBy}
        onValueChange={(value: SortBy) => dispatch(setSortBy(value))}
      >
        <SelectTrigger className="w-[140px]">
          <SelectValue />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="createdAt">Created Date</SelectItem>
          <SelectItem value="dueDate">Due Date</SelectItem>
        </SelectContent>
      </Select>
      <Button
        variant="ghost"
        size="icon"
        onClick={() => dispatch(toggleSortOrder())}
      >
        {sortOrder === 'asc' ? (
          <ArrowUp className="h-4 w-4" />
        ) : (
          <ArrowDown className="h-4 w-4" />
        )}
      </Button>
    </div>
  );
}
