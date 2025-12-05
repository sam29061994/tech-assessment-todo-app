import { useAppDispatch, useAppSelector } from '@/app/hooks';
import { setSelectedCategory } from '@/features/filters/filtersSlice';
import { useGetCategoriesQuery, useDeleteCategoryMutation } from '@/services/api';
import { CategoryItem } from './CategoryItem';
import { cn } from '@/lib/utils';

export function CategoryList() {
  const dispatch = useAppDispatch();
  const selectedCategoryId = useAppSelector(
    (state) => state.filters.selectedCategoryId
  );
  const { data: categories, isLoading } = useGetCategoriesQuery();
  const [deleteCategory] = useDeleteCategoryMutation();

  if (isLoading) {
    return <div className="text-sm text-muted-foreground">Loading...</div>;
  }

  return (
    <div className="space-y-1">
      <div
        className={cn(
          'flex items-center rounded-md px-3 py-2 cursor-pointer transition-colors',
          selectedCategoryId === null
            ? 'bg-primary text-primary-foreground'
            : 'hover:bg-muted'
        )}
        onClick={() => dispatch(setSelectedCategory(null))}
      >
        <span className="text-sm font-medium">All Categories</span>
      </div>

      {categories?.map((category) => (
        <CategoryItem
          key={category.id}
          category={category}
          isSelected={selectedCategoryId === category.id}
          onSelect={() => dispatch(setSelectedCategory(category.id))}
          onDelete={() => deleteCategory(category.id)}
        />
      ))}

      {categories?.length === 0 && (
        <p className="text-sm text-muted-foreground px-3 py-2">
          No categories yet
        </p>
      )}
    </div>
  );
}
