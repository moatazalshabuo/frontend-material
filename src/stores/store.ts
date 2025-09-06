import { combineReducers, configureStore } from '@reduxjs/toolkit';
import { persistStore, persistReducer } from 'redux-persist'
import storage from 'redux-persist/lib/storage'
import ChatSlice from './ChatSlice';
 // يستخدم localStorage
const persistConfig = {
    key: 'ChatsSlice',
    storage
}
const prisistChats = persistReducer(persistConfig,ChatSlice)
export const store = configureStore({
  reducer:combineReducers({
    ChatSlice:prisistChats
  })
})

export const persitor = persistStore(store);

// Infer the `RootState` and `AppDispatch` types from the store itself
export type RootState = ReturnType<typeof store.getState>
// Inferred type: {posts: PostsState, comments: CommentsState, users: UsersState}
export type AppDispatch = typeof store.dispatch

