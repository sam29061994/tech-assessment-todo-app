import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';
import type {
  Todo,
  Category,
  CreateTodoPayload,
  UpdateTodoPayload,
  CreateCategoryPayload,
  ApiResponse,
} from '@/types';

export const api = createApi({
  reducerPath: 'api',
  baseQuery: fetchBaseQuery({ baseUrl: '/api' }),
  tagTypes: ['Todo', 'Category'],
  endpoints: (build) => ({
    // Todo endpoints
    getTodos: build.query<Todo[], void>({
      query: () => 'todos',
      transformResponse: (response: ApiResponse<Todo[]>) => response.data,
      providesTags: (result) =>
        result
          ? [
              ...result.map(({ id }) => ({ type: 'Todo' as const, id })),
              { type: 'Todo', id: 'LIST' },
            ]
          : [{ type: 'Todo', id: 'LIST' }],
    }),

    getTodo: build.query<Todo, string>({
      query: (id) => `todos/${id}`,
      transformResponse: (response: ApiResponse<Todo>) => response.data,
      providesTags: (_result, _error, id) => [{ type: 'Todo', id }],
    }),

    createTodo: build.mutation<Todo, CreateTodoPayload>({
      query: (body) => ({
        url: 'todos',
        method: 'POST',
        body,
      }),
      transformResponse: (response: ApiResponse<Todo>) => response.data,
      invalidatesTags: [{ type: 'Todo', id: 'LIST' }],
    }),

    updateTodo: build.mutation<Todo, UpdateTodoPayload>({
      query: ({ id, ...body }) => ({
        url: `todos/${id}`,
        method: 'PATCH',
        body,
      }),
      transformResponse: (response: ApiResponse<Todo>) => response.data,
      invalidatesTags: (_result, _error, { id }) => [
        { type: 'Todo', id },
        { type: 'Todo', id: 'LIST' },
      ],
    }),

    deleteTodo: build.mutation<void, string>({
      query: (id) => ({
        url: `todos/${id}`,
        method: 'DELETE',
      }),
      invalidatesTags: (_result, _error, id) => [
        { type: 'Todo', id },
        { type: 'Todo', id: 'LIST' },
      ],
    }),

    toggleTodo: build.mutation<Todo, string>({
      query: (id) => ({
        url: `todos/${id}/toggle`,
        method: 'PATCH',
      }),
      transformResponse: (response: ApiResponse<Todo>) => response.data,
      invalidatesTags: (_result, _error, id) => [
        { type: 'Todo', id },
        { type: 'Todo', id: 'LIST' },
      ],
    }),

    // Category endpoints
    getCategories: build.query<Category[], void>({
      query: () => 'categories',
      transformResponse: (response: ApiResponse<Category[]>) => response.data,
      providesTags: (result) =>
        result
          ? [
              ...result.map(({ id }) => ({ type: 'Category' as const, id })),
              { type: 'Category', id: 'LIST' },
            ]
          : [{ type: 'Category', id: 'LIST' }],
    }),

    createCategory: build.mutation<Category, CreateCategoryPayload>({
      query: (body) => ({
        url: 'categories',
        method: 'POST',
        body,
      }),
      transformResponse: (response: ApiResponse<Category>) => response.data,
      invalidatesTags: [{ type: 'Category', id: 'LIST' }],
    }),

    deleteCategory: build.mutation<void, string>({
      query: (id) => ({
        url: `categories/${id}`,
        method: 'DELETE',
      }),
      invalidatesTags: [
        { type: 'Category', id: 'LIST' },
        { type: 'Todo', id: 'LIST' },
      ],
    }),
  }),
});

export const {
  useGetTodosQuery,
  useGetTodoQuery,
  useCreateTodoMutation,
  useUpdateTodoMutation,
  useDeleteTodoMutation,
  useToggleTodoMutation,
  useGetCategoriesQuery,
  useCreateCategoryMutation,
  useDeleteCategoryMutation,
} = api;
