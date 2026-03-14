import { useState } from 'react';
import '../App.css';
import { ThemeProvider } from '../shared/lib/theme';
import { MainLayout } from '../shared/layouts/MainLayout';
import { PostList } from '../widgets/PostList';
import { ThemeSwitcher } from '../features/ThemeSwitcher/ui/ThemeSwitcher';
import { Button } from '../shared/ui/Button/Button';
import { Modal } from '../shared/ui/Modal/Modal';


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
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <ThemeProvider>
      <MainLayout>
        <div style={{ 
          display: 'flex', 
          justifyContent: 'space-between',  // Изменили на space-between
          alignItems: 'center',
          marginBottom: '20px' 
        }}>
          <Button 
            onClick={() => setIsModalOpen(true)}
            variant="secondary"
          >
            ℹ️ О проекте
          </Button>
          <ThemeSwitcher />
        </div>
        
        <PostList posts={mockPosts} />

        {/* Модалка */}
        <Modal 
          isOpen={isModalOpen}
          onClose={() => setIsModalOpen(false)}
          title="О проекте"
        >
          <p>Это учебный проект на React + TypeScript.</p>
          <p>Что реализовано:</p>
          <ul>
            <li>Структура по FSD</li>
            <li>Список постов с props</li>
            <li>Переключение темы (Context)</li>
            <li>React Portal для модалки</li>
            <li>Переиспользуемые Button и Modal</li>
          </ul>
          <p>Версия: 1.0.0</p>
          <div style={{ textAlign: 'right', marginTop: '20px' }}>
            <Button onClick={() => setIsModalOpen(false)}>
              Закрыть
            </Button>
          </div>
        </Modal>
      </MainLayout>
    </ThemeProvider>
  );
}

export default App;