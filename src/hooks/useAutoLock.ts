import { useEffect, useRef } from 'react';
import { AppState, AppStateStatus } from 'react-native';
import { AUTO_LOCK_TIMEOUT } from '@utils/constants';
import { useAppDispatch, useAppSelector } from '@app/hooks';
import { lockApp } from '@features/auth/authSlice';

export const useAutoLock = () => {
  const dispatch = useAppDispatch();
  const { isAuthenticated, isLocked } = useAppSelector(state => state.auth);
  const inactivityTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const resetTimer = () => {
    if (inactivityTimer.current) {
      clearTimeout(inactivityTimer.current);
    }

    if (isAuthenticated && !isLocked) {
      inactivityTimer.current = setTimeout(() => {
        dispatch(lockApp());
      }, AUTO_LOCK_TIMEOUT);
    }
  };

  useEffect(() => {
    if (!isAuthenticated) return;

    const subscription = AppState.addEventListener(
      'change',
      (nextAppState: AppStateStatus) => {
        if (nextAppState === 'background' || nextAppState === 'inactive') {
          dispatch(lockApp());
          if (inactivityTimer.current) {
            clearTimeout(inactivityTimer.current);
          }
        } else if (nextAppState === 'active' && isLocked) {
          resetTimer();
        }
      },
    );

    resetTimer();

    return () => {
      subscription.remove();
      if (inactivityTimer.current) {
        clearTimeout(inactivityTimer.current);
      }
    };
  }, [isAuthenticated, isLocked]);

  return { resetTimer };
};
