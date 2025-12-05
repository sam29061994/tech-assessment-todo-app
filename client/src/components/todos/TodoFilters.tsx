import { useAppDispatch, useAppSelector } from '@/app/hooks';
import { setStatusFilter } from '@/features/filters/filtersSlice';
import { Button } from '@/components/ui/button';
import type { FilterStatus } from '@/types';

const filters: { label: string; value: FilterStatus }[] = [
  { label: 'All', value: 'all' },
  { label: 'Active', value: 'active' },
  { label: 'Completed', value: 'completed' },
];

export function TodoFilters() {
  const dispatch = useAppDispatch();
  const currentFilter = useAppSelector((state) => state.filters.status);

  return (
    <div className="flex gap-2">
      {filters.map((filter) => (
        <Button
          key={filter.value}
          variant={currentFilter === filter.value ? 'default' : 'outline'}
          size="sm"
          onClick={() => dispatch(setStatusFilter(filter.value))}
        >
          {filter.label}
        </Button>
      ))}
    </div>
  );
}
