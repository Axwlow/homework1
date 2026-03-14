import { useTheme } from '../../../shared/lib/theme';

interface PostCardProps {
  title: string;
  body: string;
}

export const PostCard = ({ title, body }: PostCardProps) => {
  const { theme } = useTheme();

  return (
    <div style={{
      border: `1px solid ${theme === 'light' ? '#ddd' : '#444'}`,
      borderRadius: '8px',
      padding: '16px',
      marginBottom: '16px',
      backgroundColor: theme === 'light' ? '#f9f9f9' : '#2d2d2d',
      color: theme === 'light' ? '#333' : '#fff',
      transition: 'all 0.3s ease'
    }}>
      <h3 style={{ marginTop: 0 }}>{title}</h3>
      <p style={{ color: theme === 'light' ? '#666' : '#ccc' }}>{body}</p>
    </div>
  );
};