// posts/:id

import { useParams, Link } from 'react-router-dom';
import { usePosts } from '../features/PostList/model/hooks/usePosts';
import { api } from '../shared/api/jsonPlaceholder';
import { useState, useEffect } from 'react';
import styles from './Pages.module.css';

export const PostDetailPage = () => {
  const { id } = useParams();
  const { post, loading, error } = usePosts({ postId: Number(id) });
  const [comments, setComments] = useState([]);
  const [showComments, setShowComments] = useState(false);

  useEffect(() => {
    if (post?.id) {
      api.getCommentsByPostId(post.id).then(setComments);
    }
  }, [post]);

  if (loading) return <div className={styles.loading}>Загрузка поста...</div>;
  if (error) return <div className={styles.error}>{error}</div>;
  if (!post) return <div className={styles.notFound}>Пост не найден</div>;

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
        onClick={() => setShowComments(!showComments)}
      >
        {showComments ? 'Скрыть комментарии' : `Показать комментарии (${comments.length})`}
      </button>

      {showComments && (
        <div className={styles.commentsList}>
          {comments.map((comment: any) => (
            <div key={comment.id} className={styles.comment}>
              <strong>{comment.name}</strong>
              <small>{comment.email}</small>
              <p>{comment.body}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};