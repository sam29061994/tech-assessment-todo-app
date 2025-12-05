import { createSlice } from '@reduxjs/toolkit';
import type { PayloadAction } from '@reduxjs/toolkit';
import type { FilterStatus, SortBy, SortOrder } from '@/types';

interface FiltersState {
  status: FilterStatus;
  sortBy: SortBy;
  sortOrder: SortOrder;
  selectedCategoryId: string | null;
  groupByCategory: boolean;
}

const initialState: FiltersState = {
  status: 'all',
  sortBy: 'createdAt',
  sortOrder: 'desc',
  selectedCategoryId: null,
  groupByCategory: false,
};

const filtersSlice = createSlice({
  name: 'filters',
  initialState,
  reducers: {
    setStatusFilter: (state, action: PayloadAction<FilterStatus>) => {
      state.status = action.payload;
    },
    setSortBy: (state, action: PayloadAction<SortBy>) => {
      state.sortBy = action.payload;
    },
    setSortOrder: (state, action: PayloadAction<SortOrder>) => {
      state.sortOrder = action.payload;
    },
    setSelectedCategory: (state, action: PayloadAction<string | null>) => {
      state.selectedCategoryId = action.payload;
    },
    toggleSortOrder: (state) => {
      state.sortOrder = state.sortOrder === 'asc' ? 'desc' : 'asc';
    },
    setGroupByCategory: (state, action: PayloadAction<boolean>) => {
      state.groupByCategory = action.payload;
    },
  },
});

export const {
  setStatusFilter,
  setSortBy,
  setSortOrder,
  setSelectedCategory,
  toggleSortOrder,
  setGroupByCategory,
} = filtersSlice.actions;

export default filtersSlice.reducer;
