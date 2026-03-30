// RTK Query для комментариев

import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';

export interface Comment {
  id: number;
  postId: number;
  name: string;
  email: string;
  body: string;
}

export const commentsApi = createApi({
  reducerPath: 'commentsApi',
  baseQuery: fetchBaseQuery({ 
    baseUrl: 'https://jsonplaceholder.typicode.com/' 
  }),
  tagTypes: ['Comments'],
  endpoints: (builder) => ({
    // Получить комментарии к посту
    getCommentsByPostId: builder.query<Comment[], number>({
      query: (postId) => `posts/${postId}/comments`,
      providesTags: (result, _error, postId) =>
        result
          ? [
              ...result.map(({ id }) => ({ type: 'Comments' as const, id })),
              { type: 'Comments', id: `POST_${postId}` },
            ]
          : [{ type: 'Comments', id: `POST_${postId}` }],
    }),
  }),
});

export const { useGetCommentsByPostIdQuery } = commentsApi;