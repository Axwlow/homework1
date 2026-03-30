import { useParams, Link } from 'react-router-dom';
import { useState } from 'react';
import { useGetPostByIdQuery } from '../entities/post/api/postsApi';
import { useGetCommentsByPostIdQuery } from '../entities/comment/api/commentsApi';
import styles from './Pages.module.css';

export const PostDetailPage = () => {
  const { id } = useParams();
  const postId = Number(id);
  
  // RTK Query автоматически кэширует запросы
  const { data: post, isLoading: postLoading, isError: postError } = useGetPostByIdQuery(postId);
  const { data: comments = [], isLoading: commentsLoading } = useGetCommentsByPostIdQuery(postId, {
    skip: !post, // не загружаем комментарии, пока не загружен пост
  });
  
  const [showComments, setShowComments] = useState(false);

  if (postLoading) return <div className={styles.loading}>Загрузка поста...</div>;
  if (postError) return <div className={styles.error}>Ошибка загрузки поста</div>;
  if (!post) return <div className={styles.notFound}>Пост не найден</div>;

  const handleToggleComments = () => {
    setShowComments(!showComments);
  };

  return (
    <div className={styles.page}>
      <Link to="/posts" className={styles.backLink}>← Назад к постам</Link>
      
      <div className={styles.postDetail}>
        <h1>{post.title}</h1>
        <p>{post.body}</p>
        <div className={styles.userLinks}>
          <Link to={`/users/${post.userId}/posts`}>📝 Посты пользователя</Link>
          <Link to={`/users/${post.userId}/albums`}>🖼️ Альбомы пользователя</Link>
          <Link to={`/users/${post.userId}/todos`}>✅ Задачи пользователя</Link>
        </div>
      </div>

      <button 
        className={styles.commentsButton}
        onClick={handleToggleComments}
      >
        {showComments ? '▲ Скрыть комментарии' : `💬 Показать комментарии (${comments.length})`}
      </button>

      {showComments && (
        <div className={styles.commentsList}>
          {commentsLoading && (
            <div className={styles.commentLoading}>⏳ Загрузка комментариев...</div>
          )}
          
          {!commentsLoading && comments.length === 0 && (
            <div className={styles.commentEmpty}>Нет комментариев к этому посту</div>
          )}
          
          {!commentsLoading && comments.map((comment) => (
            <div key={comment.id} className={styles.comment}>
              <div className={styles.commentHeader}>
                <strong>{comment.name}</strong>
                <span className={styles.commentEmail}>{comment.email}</span>
              </div>
              <p>{comment.body}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};