import { useState, useCallback } from 'react';
import styles from './CommentList.module.css';

interface Comment {
  id: number;
  author: string;
  text: string;
  date: string;
}

interface CommentListProps {
  comments: Comment[];
}

const getInitials = (name: string) => {
  return name.charAt(0).toUpperCase();
};

const getAvatarColor = (name: string) => {
  const colors = ['#4a90e2', '#6c5ce7', '#e84393', '#f39c12', '#27ae60', '#e74c3c'];
  const index = name.charCodeAt(0) % colors.length;
  return colors[index];
};

export const CommentList = ({ comments }: CommentListProps) => {
  const [isOpen, setIsOpen] = useState(false);

  const toggleComments = useCallback(() => {
    setIsOpen(prev => !prev);
  }, []);

  if (comments.length === 0) return null;

  return (
    <div className={styles.commentList}>
      <button className={styles.toggleButton} onClick={toggleComments}>
        {isOpen ? '▲ Скрыть комментарии' : '▼ Показать комментарии'}
        <span className={styles.count}>({comments.length})</span>
      </button>
      
      {isOpen && (
        <div className={styles.commentsContainer}>
          {comments.map(comment => (
            <div key={comment.id} className={styles.comment}>
              <div className={styles.commentHeader}>
                <div 
                  className={styles.avatar}
                  style={{ backgroundColor: getAvatarColor(comment.author) }}
                >
                  {getInitials(comment.author)}
                </div>
                <span className={styles.author}>{comment.author}</span>
                <span className={styles.date}>{comment.date}</span>
              </div>
              <p className={styles.commentText}>{comment.text}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};