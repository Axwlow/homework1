// users/:id/todos

import { useParams } from 'react-router-dom';
import { useState, useEffect } from 'react';
import { api } from '../shared/api/jsonPlaceholder';
import type { Todo } from '../shared/api/jsonPlaceholder';
import { UserTabs } from '../widgets/UserTabs/UserTabs';
import styles from './Pages.module.css';

export const UserTodosPage = () => {
  const { id } = useParams();
  const [todos, setTodos] = useState<Todo[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.getTodosByUserId(Number(id)).then(data => {
      setTodos(data);
      setLoading(false);
    });
  }, [id]);

  const toggleTodo = (todoId: number) => {
    setTodos(prev =>
      prev.map(todo =>
        todo.id === todoId ? { ...todo, completed: !todo.completed } : todo
      )
    );
  };

  if (loading) return <div className={styles.loading}>Загрузка задач...</div>;

  const completedCount = todos.filter(t => t.completed).length;

  return (
    <div className={styles.page}>
      <UserTabs userId={Number(id)} activeTab="todos" />
      <h1>Задачи пользователя #{id}</h1>
      <div className={styles.todosStats}>
        Выполнено: {completedCount} / {todos.length}
      </div>
      <div className={styles.todosList}>
        {todos.map(todo => (
          <div 
            key={todo.id} 
            className={`${styles.todoItem} ${todo.completed ? styles.completed : ''}`}
            onClick={() => toggleTodo(todo.id)}
          >
            <input type="checkbox" checked={todo.completed} readOnly />
            <span>{todo.title}</span>
          </div>
        ))}
      </div>
    </div>
  );
};