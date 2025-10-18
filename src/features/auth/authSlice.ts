import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { SUPERADMIN_USERS } from '@utils/constants';
import { User } from '../../types';

interface AuthState {
  user: User | null;
  isAuthenticated: boolean;
  isSuperadmin: boolean;
  isLocked: boolean;
}

const initialState: AuthState = {
  user: null,
  isAuthenticated: false,
  isSuperadmin: false,
  isLocked: false,
};

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    setUser: (state, action: PayloadAction<User>) => {
      state.user = action.payload;
      state.isAuthenticated = true;
      state.isSuperadmin = SUPERADMIN_USERS.includes(action.payload.username);
    },
    clearUser: state => {
      state.user = null;
      state.isAuthenticated = false;
      state.isSuperadmin = false;
      state.isLocked = false;
    },
    lockApp: state => {
      state.isLocked = true;
    },
    unlockApp: state => {
      state.isLocked = false;
    },
  },
});

export const { setUser, clearUser, lockApp, unlockApp } = authSlice.actions;
export default authSlice.reducer;
