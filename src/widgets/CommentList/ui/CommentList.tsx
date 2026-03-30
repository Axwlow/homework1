import /*React,*/ { useState, useCallback, /*(type MouseEventHandler*/ } from 'react';
import { type Comment } from '../../../entities/comment/model/types';
import { useTheme } from '../../../shared/lib/theme';
import styles from './CommentList.module.css';

interface CommentListProps {
  comments: Comment[];
  isLoading?: boolean;
}

const getInitials = (name: string): string => {
  return name.charAt(0).toUpperCase();
};

const getAvatarColor = (name: string): string => {
  const colors = ['#4a90e2', '#6c5ce7', '#e84393', '#f39c12', '#27ae60', '#e74c3c'];
  const index = name.charCodeAt(0) % colors.length;
  return colors[index];
};

export const CommentList = ({ comments, isLoading = false }: CommentListProps) => {
  const [isOpen, setIsOpen] = useState<boolean>(false);
  const { theme } = useTheme();

  const toggleComments = useCallback(() => {
    setIsOpen((prev) => !prev);
  }, []);

  if (comments.length === 0 && !isLoading) return null;

  return (
    <div className={styles.commentList}>
      <button className={styles.toggleButton} onClick={toggleComments}>
        {isOpen ? '▲ Скрыть комментарии' : '▼ Показать комментарии'}
        <span className={styles.count}>({comments.length})</span>
      </button>

      {isOpen && (
        <div className={styles.commentsContainer}>
          {isLoading && <div className={styles.commentLoading}>⏳ Загрузка комментариев...</div>}
          {!isLoading &&
            comments.map((comment) => (
              <div key={comment.id} className={styles.comment}>
                <div className={styles.commentHeader}>
                  <div
                    className={styles.avatar}
                    style={{ backgroundColor: getAvatarColor(comment.name) }}
                  >
                    {getInitials(comment.name)}
                  </div>
                  <span className={styles.author}>{comment.name}</span>
                  <span className={styles.date}>{comment.email}</span>
                </div>
                <p className={styles.commentText}>{comment.body}</p>
              </div>
            ))}
        </div>
      )}
    </div>
  );
};