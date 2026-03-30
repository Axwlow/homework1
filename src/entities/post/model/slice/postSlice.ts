// createEntityAdapter для постов

import { createSlice, createEntityAdapter,  } from '@reduxjs/toolkit';
import type { PayloadAction } from '@reduxjs/toolkit';
import { postsApi } from '../../api/postsApi';
import type { Post } from '../../api/postsApi';


// Создаем адаптер для нормализации данных
export const postsAdapter = createEntityAdapter<Post>({
  // сортировка по id (новые сверху)
  sortComparer: (a, b) => b.id - a.id,
});

// Начальное состояние
interface PostsState {
  selectedPostId: number | null;
  filterMinLength: number;
}

const initialState = postsAdapter.getInitialState<PostsState>({
  selectedPostId: null,
  filterMinLength: 0,
});

const postSlice = createSlice({
  name: 'posts',
  initialState,
  reducers: {
    // Выбрать пост
    selectPost: (state, action: PayloadAction<number>) => {
      state.selectedPostId = action.payload;
    },
    // Очистить выбранный пост
    clearSelectedPost: (state) => {
      state.selectedPostId = null;
    },
    // Установить фильтр по длине заголовка
    setFilterMinLength: (state, action: PayloadAction<number>) => {
      state.filterMinLength = action.payload;
    },
  },
  extraReducers: (builder) => {
    // Добавляем посты в store после успешной загрузки
    builder
      .addMatcher(
        postsApi.endpoints.getAllPosts.matchFulfilled,
        (state, { payload }) => {
          postsAdapter.setAll(state, payload);
        }
      )
      .addMatcher(
        postsApi.endpoints.getPostsByUserId.matchFulfilled,
        (state, { payload }) => {
          postsAdapter.setAll(state, payload);
        }
      )
      .addMatcher(
        postsApi.endpoints.getPostById.matchFulfilled,
        (state, { payload }) => {
          postsAdapter.upsertOne(state, payload);
        }
      );
  },
});

export const { selectPost, clearSelectedPost, setFilterMinLength } = postSlice.actions;

// Селекторы
export const {
  selectAll: selectAllPosts,
  selectById: selectPostById,
  selectIds: selectPostIds,
} = postsAdapter.getSelectors((state: any) => state.posts);

export default postSlice.reducer;