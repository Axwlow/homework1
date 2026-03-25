import { useTheme } from '../../../shared/lib/theme';
import styles from './PostCard.module.css';

interface PostCardProps {
  title: string;
  body: string;
}

export const PostCard = ({ title, body }: PostCardProps) => {
  const { theme } = useTheme();


  const cardClass = `${styles.card} ${
    theme === 'light' ? styles.cardLight : styles.cardDark
  }`;


  const bodyClass = `${styles.body} ${
    theme === 'light' ? styles.bodyLight : styles.bodyDark
  }`;

  return (
    <div className={cardClass}>
      <h3 className={styles.title}>{title}</h3>
      <p className={bodyClass}>{body}</p>
    </div>
  );
};