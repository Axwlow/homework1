// конфигурация маршрутов

import { createBrowserRouter } from 'react-router-dom';
import { PostsPage } from '../../../pages/PostsPage';
import { PostDetailPage } from '../../../pages/PostDetailPage';
import { UserAlbumsPage } from '../../../pages/UserAlbumsPage';
import { AlbumPhotosPage } from '../../../pages/AlbumPhotosPage';
import { UserTodosPage } from '../../../pages/UserTodosPage';
import { UserPostsPage } from '../../../pages/UserPostsPage';
import { MainLayout } from '../../../shared/layouts/MainLayout';

export const router = createBrowserRouter([
  {
    path: '/',
    element: <MainLayout><PostsPage /></MainLayout>,
  },
  {
    path: '/posts',
    element: <MainLayout><PostsPage /></MainLayout>,
  },
  {
    path: '/posts/:id',
    element: <MainLayout><PostDetailPage /></MainLayout>,
  },
  {
    path: '/users/:id/posts',
    element: <MainLayout><UserPostsPage /></MainLayout>,
  },
  {
    path: '/users/:id/albums',
    element: <MainLayout><UserAlbumsPage /></MainLayout>,
  },
  {
    path: '/albums/:id/photos',
    element: <MainLayout><AlbumPhotosPage /></MainLayout>,
  },
  {
    path: '/users/:id/todos',
    element: <MainLayout><UserTodosPage /></MainLayout>,
  },
]);