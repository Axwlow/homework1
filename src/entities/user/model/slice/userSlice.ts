import { createSlice, createEntityAdapter, type PayloadAction } from '@reduxjs/toolkit';

export interface User {
  id: number;
  name: string;
  username: string;
  email: string;
}

// Адаптер автоматически использует поле id
export const usersAdapter = createEntityAdapter<User>();

// Определяем тип состояния явно
interface UsersState {
  ids: number[];
  entities: Record<number, User>;
  selectedUserId: number | null;
}

// Начальное состояние с правильным типом
const initialState: UsersState = {
  ...usersAdapter.getInitialState(),
  selectedUserId: null,
};

const userSlice = createSlice({
  name: 'users',
  initialState,
  reducers: {
    // Добавить пользователя
    addUser: usersAdapter.addOne,
    // Добавить несколько пользователей
    addUsers: usersAdapter.addMany,
    // Удалить пользователя (если нужно)
    removeUser: usersAdapter.removeOne,
    // Выбрать пользователя
    selectUser: (state, action: PayloadAction<number>) => {
      state.selectedUserId = action.payload; // ✅ number присваивается к number | null
    },
    // Очистить выбранного пользователя
    clearSelectedUser: (state) => {
      state.selectedUserId = null;
    },
  },
});

export const { 
  addUser, 
  addUsers, 
  removeUser,
  selectUser, 
  clearSelectedUser 
} = userSlice.actions;

// Селекторы
export const {
  selectAll: selectAllUsers,
  selectById: selectUserById,
  selectIds: selectUserIds,
} = usersAdapter.getSelectors(
  (state: { users: UsersState }) => state.users
);

export default userSlice.reducer;