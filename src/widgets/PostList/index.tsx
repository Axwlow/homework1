// src/widgets/PostList/index.tsx

import { PostCard } from '../../entities/post/ui/PostCard';

interface Post {
  id: number;
  title: string;
  body: string;
}

interface PostListProps {
  posts: Post[];  // принимаем массив постов через props
}

export const PostList = ({ posts }: PostListProps) => {
  return (
    <div style={{
      maxWidth: '800px',
      margin: '0 auto',
      padding: '20px'
    }}>
      <h2 style={{ textAlign: 'center', marginBottom: '24px' }}>
        Список постов ({posts.length})
      </h2>
      {posts.map(post => (
        <PostCard 
          key={post.id} 
          title={post.title}
          body={post.body}
        />
      ))}
    </div>
  );
};