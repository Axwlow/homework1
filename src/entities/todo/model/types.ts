export interface Todo {
  id: number;
  userId: number;
  title: string;
  completed: boolean;
}

export interface TodoState {
  filterStatus: 'all' | 'completed' | 'active';
}