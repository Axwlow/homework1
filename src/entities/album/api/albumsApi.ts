// RTK Query для альбомов

import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';

export interface Album {
  id: number;
  userId: number;
  title: string;
}

export interface Photo {
  userId: any;
  id: number;
  albumId: number;
  title: string;
  url: string;
  thumbnailUrl: string;
}

export const albumsApi = createApi({
  reducerPath: 'albumsApi',
  baseQuery: fetchBaseQuery({ 
    baseUrl: 'https://jsonplaceholder.typicode.com/' 
  }),
  tagTypes: ['Albums', 'Photos'],
  endpoints: (builder) => ({
    // Получить альбомы пользователя
    getAlbumsByUserId: builder.query<Album[], number>({
      query: (userId) => `users/${userId}/albums`,
      providesTags: (result, _error, userId) =>
        result
          ? [
              ...result.map(({ id }) => ({ type: 'Albums' as const, id })),
              { type: 'Albums', id: `USER_${userId}` },
            ]
          : [{ type: 'Albums', id: `USER_${userId}` }],
    }),
    
    // Получить фото из альбома
    getPhotosByAlbumId: builder.query<Photo[], number>({
      query: (albumId) => `albums/${albumId}/photos`,
      providesTags: (result, _error, albumId) =>
        result
          ? [
              ...result.map(({ id }) => ({ type: 'Photos' as const, id })),
              { type: 'Photos', id: `ALBUM_${albumId}` },
            ]
          : [{ type: 'Photos', id: `ALBUM_${albumId}` }],
    }),
  }),
});

export const { useGetAlbumsByUserIdQuery, useGetPhotosByAlbumIdQuery } = albumsApi;