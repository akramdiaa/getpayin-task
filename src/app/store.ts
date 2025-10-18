import { configureStore } from '@reduxjs/toolkit';
import authReducer from '../features/auth/authSlice';
import Reactotron from '../config/reactotron';

const reactotronEnhancer =
  __DEV__ && (Reactotron as any).createEnhancer
    ? (Reactotron as any).createEnhancer()
    : undefined;

export const store = configureStore({
  reducer: {
    auth: authReducer,
  },
  enhancers: getDefaultEnhancers => {
    if (reactotronEnhancer) {
      return getDefaultEnhancers().concat(reactotronEnhancer);
    }
    return getDefaultEnhancers();
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
