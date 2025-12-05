import { useMemo } from 'react';
import { useAppSelector, useAppDispatch } from '@/app/hooks';
import {
  useGetTodosQuery,
  useGetCategoriesQuery,
  useToggleTodoMutation,
  useDeleteTodoMutation,
} from '@/services/api';
import { setGroupByCategory } from '@/features/filters/filtersSlice';
import { TodoItem } from './TodoItem';
import { TodoFilters } from './TodoFilters';
import { TodoSortControls } from './TodoSortControls';
import { Button } from '@/components/ui/button';
import { LayoutList, LayoutGrid } from 'lucide-react';
import type { Todo, Category } from '@/types';

interface TodoListProps {
  onEditTodo: (todo: Todo) => void;
}

export function TodoList({ onEditTodo }: TodoListProps) {
  const dispatch = useAppDispatch();
  const filters = useAppSelector((state) => state.filters);
  const { data: todos, isLoading: todosLoading } = useGetTodosQuery();
  const { data: categories } = useGetCategoriesQuery();
  const [toggleTodo] = useToggleTodoMutation();
  const [deleteTodo] = useDeleteTodoMutation();

  const filteredAndSortedTodos = useMemo(() => {
    if (!todos) return [];

    let result = [...todos];

    // Filter by status
    if (filters.status === 'active') {
      result = result.filter((t) => !t.completed);
    } else if (filters.status === 'completed') {
      result = result.filter((t) => t.completed);
    }

    // Filter by category
    if (filters.selectedCategoryId) {
      result = result.filter((t) => t.categoryId === filters.selectedCategoryId);
    }

    // Sort
    result.sort((a, b) => {
      const aValue = filters.sortBy === 'dueDate' ? a.dueDate : a.createdAt;
      const bValue = filters.sortBy === 'dueDate' ? b.dueDate : b.createdAt;

      if (!aValue && !bValue) return 0;
      if (!aValue) return 1;
      if (!bValue) return -1;

      const comparison =
        new Date(aValue).getTime() - new Date(bValue).getTime();
      return filters.sortOrder === 'asc' ? comparison : -comparison;
    });

    return result;
  }, [todos, filters]);

  const getCategoryForTodo = (categoryId: string | null) => {
    if (!categoryId || !categories) return undefined;
    return categories.find((c) => c.id === categoryId);
  };

  const groupedTodos = useMemo(() => {
    const groups: { category: Category | null; todos: Todo[] }[] = [];
    const categoryMap = new Map<string | null, Todo[]>();

    filteredAndSortedTodos.forEach((todo) => {
      const key = todo.categoryId;
      if (!categoryMap.has(key)) {
        categoryMap.set(key, []);
      }
      categoryMap.get(key)!.push(todo);
    });

    // Add uncategorized first
    if (categoryMap.has(null)) {
      groups.push({ category: null, todos: categoryMap.get(null)! });
    }

    // Add categorized todos
    categories?.forEach((cat) => {
      if (categoryMap.has(cat.id)) {
        groups.push({ category: cat, todos: categoryMap.get(cat.id)! });
      }
    });

    return groups;
  }, [filteredAndSortedTodos, categories]);

  if (todosLoading) {
    return (
      <div className="flex items-center justify-center h-64">
        <p className="text-muted-foreground">Loading todos...</p>
      </div>
    );
  }

  const renderTodoItem = (todo: Todo) => (
    <TodoItem
      key={todo.id}
      todo={todo}
      category={getCategoryForTodo(todo.categoryId)}
      onToggle={() => toggleTodo(todo.id)}
      onEdit={() => onEditTodo(todo)}
      onDelete={() => deleteTodo(todo.id)}
    />
  );

  const renderGroupedView = () => (
    <div className="space-y-6">
      {groupedTodos.map((group, idx) => (
        <div key={group.category?.id ?? 'uncategorized'} className="space-y-3">
          <div className="flex items-center gap-2">
            {group.category ? (
              <>
                <div
                  className="h-3 w-3 rounded-full"
                  style={{ backgroundColor: group.category.color }}
                />
                <h3 className="font-semibold">{group.category.name}</h3>
              </>
            ) : (
              <h3 className="font-semibold text-muted-foreground">Uncategorized</h3>
            )}
            <span className="text-sm text-muted-foreground">
              ({group.todos.length})
            </span>
          </div>
          <div className="space-y-3 pl-5">
            {group.todos.map(renderTodoItem)}
          </div>
          {idx < groupedTodos.length - 1 && (
            <div className="border-b border-border" />
          )}
        </div>
      ))}
    </div>
  );

  const renderFlatView = () => (
    <div className="space-y-3">
      {filteredAndSortedTodos.map(renderTodoItem)}
    </div>
  );

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <TodoFilters />
          <div className="flex items-center border rounded-md">
            <Button
              variant={filters.groupByCategory ? 'ghost' : 'secondary'}
              size="sm"
              className="rounded-r-none"
              onClick={() => dispatch(setGroupByCategory(false))}
              title="List view"
            >
              <LayoutList className="h-4 w-4" />
            </Button>
            <Button
              variant={filters.groupByCategory ? 'secondary' : 'ghost'}
              size="sm"
              className="rounded-l-none"
              onClick={() => dispatch(setGroupByCategory(true))}
              title="Group by category"
            >
              <LayoutGrid className="h-4 w-4" />
            </Button>
          </div>
        </div>
        <TodoSortControls />
      </div>

      {filteredAndSortedTodos.length === 0 ? (
        <div className="flex flex-col items-center justify-center h-64 text-center">
          <p className="text-muted-foreground text-lg">No todos found</p>
          <p className="text-sm text-muted-foreground mt-1">
            {filters.status !== 'all' || filters.selectedCategoryId
              ? 'Try adjusting your filters'
              : 'Create your first todo to get started'}
          </p>
        </div>
      ) : filters.groupByCategory ? (
        renderGroupedView()
      ) : (
        renderFlatView()
      )}

      <div className="text-sm text-muted-foreground">
        {filteredAndSortedTodos.length} todo
        {filteredAndSortedTodos.length !== 1 ? 's' : ''}
        {filters.status !== 'all' && ` (${filters.status})`}
      </div>
    </div>
  );
}
