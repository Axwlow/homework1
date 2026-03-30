// RTK Query для задач

import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';

export interface Todo {
  id: number;
  userId: number;
  title: string;
  completed: boolean;
}

export const todosApi = createApi({
  reducerPath: 'todosApi',
  baseQuery: fetchBaseQuery({ 
    baseUrl: 'https://jsonplaceholder.typicode.com/' 
  }),
  tagTypes: ['Todos'],
  endpoints: (builder) => ({
    // Получить задачи пользователя
    getTodosByUserId: builder.query<Todo[], number>({
      query: (userId) => `users/${userId}/todos`,
      providesTags: (result, _error, userId) =>
        result
          ? [
              ...result.map(({ id }) => ({ type: 'Todos' as const, id })),
              { type: 'Todos', id: `USER_${userId}` },
            ]
          : [{ type: 'Todos', id: `USER_${userId}` }],
    }),
    
    // Обновить задачу (мутация для инвалидации кэша)
    updateTodo: builder.mutation<Todo, { id: number; completed: boolean }>({
      query: ({ id, completed }) => ({
        url: `todos/${id}`,
        method: 'PATCH',
        body: { completed },
      }),
      invalidatesTags: (_result, _error, { id }) => [{ type: 'Todos', id }],
    }),
  }),
});

export const { useGetTodosByUserIdQuery, useUpdateTodoMutation } = todosApi;