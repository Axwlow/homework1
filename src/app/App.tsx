import '../App.css';
import { MainLayout } from '../shared/layouts/MainLayout';
import { PostList } from '../widgets/PostList';  


const mockPosts = [
  { 
    id: 1, 
    title: 'Как выучить React за неделю', 
    body: 'Многие думают, что React сложный, но на самом деле...' 
  },
  { 
    id: 2, 
    title: 'TypeScript: начало работы', 
    body: 'TypeScript помогает писать более надежный код...' 
  },
  { 
    id: 3, 
    title: 'Vite vs Create React App', 
    body: 'Vite работает намного быстрее благодаря esbuild...' 
  },
  { 
    id: 4, 
    title: 'Props в React компонентах', 
    body: 'Props позволяют передавать данные от родителя к ребенку...' 
  }
];

function App() {
  return (
    <MainLayout>
      <PostList posts={mockPosts} />  {/* передаем посты через props */}
    </MainLayout>
  );
}

export default App;