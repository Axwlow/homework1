// кастомный хук

import { useState, useEffect, useCallback } from 'react';
import { api } from '../../../../shared/api/jsonPlaceholder';
import type { Post } from '../../../../shared/api/jsonPlaceholder';

interface UsePostsOptions {
  userId?: number;
  postId?: number;
}

export const usePosts = ({ userId, postId }: UsePostsOptions = {}) => {
  const [posts, setPosts] = useState<Post[]>([]);
  const [post, setPost] = useState<Post | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Функция загрузки всех постов
  const fetchPosts = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      const data = await api.getPosts();
      setPosts(data);
    } catch (err) {
      setError('Ошибка загрузки постов');
      console.error(err);
    } finally {
      setLoading(false);
    }
  }, []);

  // Функция загрузки постов пользователя
  const fetchUserPosts = useCallback(async () => {
    if (!userId) return;
    try {
      setLoading(true);
      setError(null);
      const data = await api.getPostsByUserId(userId);
      setPosts(data);
    } catch (err) {
      setError('Ошибка загрузки постов пользователя');
      console.error(err);
    } finally {
      setLoading(false);
    }
  }, [userId]);

  // Функция загрузки одного поста
  const fetchPostById = useCallback(async () => {
    if (!postId) return;
    try {
      setLoading(true);
      setError(null);
      const data = await api.getPostById(postId);
      setPost(data);
    } catch (err) {
      setError('Ошибка загрузки поста');
      console.error(err);
    } finally {
      setLoading(false);
    }
  }, [postId]);

  useEffect(() => {
    if (postId) {
      fetchPostById();
    } else if (userId) {
      fetchUserPosts();
    } else {
      fetchPosts();
    }
  }, [fetchPosts, fetchUserPosts, fetchPostById, userId, postId]);

  return {
    posts,
    post,
    loading,
    error,
    refetch: postId ? fetchPostById : userId ? fetchUserPosts : fetchPosts,
  };
};