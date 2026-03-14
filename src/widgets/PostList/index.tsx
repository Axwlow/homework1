import { PostCard } from '../../entities/post/ui/PostCard';

interface Post {
  id: number;
  title: string;
  body: string;
}

interface PostListProps {
  posts: Post[];
}

export const PostList = ({ posts }: PostListProps) => {
  return (
    <>  {/* React.Fragment - нет лишнего div */}
      {posts.map(post => (
        <PostCard 
          key={post.id}  // <-------------- key здесь!
          title={post.title}
          body={post.body}
        />
      ))}
    </>
  );
};