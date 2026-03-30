import /*React,*/ { type MouseEventHandler } from 'react';
import { useTheme } from '../../../shared/lib/theme';
import { type Post } from '../model/types';
import styles from './PostCard.module.css';

interface PostCardProps {
  post: Post;
  onClick?: MouseEventHandler<HTMLDivElement>;
  isCompact?: boolean;
}

export const PostCard = ({ post, onClick, isCompact = false }: PostCardProps) => {
  const { theme } = useTheme();

  const cardClass = `${styles.card} ${
    theme === 'light' ? styles.cardLight : styles.cardDark
  }`;

  const bodyClass = `${styles.body} ${
    theme === 'light' ? styles.bodyLight : styles.bodyDark
  }`;

  return (
    <div className={cardClass} onClick={onClick} role="button" tabIndex={0}>
      <h3 className={styles.title}>{post.title}</h3>
      {!isCompact && (
        <p className={bodyClass}>
          {post.body.length > 150 ? `${post.body.slice(0, 150)}...` : post.body}
        </p>
      )}
      <div className={styles.meta}>
        <span>Пользователь: {post.userId}</span>
        <span>Длина заголовка: {post.title.length}</span>
      </div>
    </div>
  );
};