// API запросы

const BASE_URL = 'https://jsonplaceholder.typicode.com';

// Типы данных
export interface Post {
  id: number;
  userId: number;
  title: string;
  body: string;
}

export interface Comment {
  id: number;
  postId: number;
  name: string;
  email: string;
  body: string;
}

export interface Album {
  id: number;
  userId: number;
  title: string;
}

export interface Photo {
  id: number;
  albumId: number;
  title: string;
  url: string;
  thumbnailUrl: string;
}

export interface Todo {
  id: number;
  userId: number;
  title: string;
  completed: boolean;
}

// Функции для запросов
export const api = {
  // Посты
  getPosts: () => fetch(`${BASE_URL}/posts`).then(res => res.json()),
  getPostById: (id: number) => fetch(`${BASE_URL}/posts/${id}`).then(res => res.json()),
  getPostsByUserId: (userId: number) => fetch(`${BASE_URL}/users/${userId}/posts`).then(res => res.json()),
  
  // Комментарии
  getCommentsByPostId: (postId: number) => fetch(`${BASE_URL}/posts/${postId}/comments`).then(res => res.json()),
  
  // Альбомы
  getAlbumsByUserId: (userId: number) => fetch(`${BASE_URL}/users/${userId}/albums`).then(res => res.json()),
  
  // Фото
  getPhotosByAlbumId: (albumId: number) => fetch(`${BASE_URL}/albums/${albumId}/photos`).then(res => res.json()),
  
  // Задачи
  getTodosByUserId: (userId: number) => fetch(`${BASE_URL}/users/${userId}/todos`).then(res => res.json()),
};