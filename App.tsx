import './global.css';
import React, { useEffect } from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { Provider } from 'react-redux';
import { PersistQueryClientProvider } from '@tanstack/react-query-persist-client';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import Toast from 'react-native-toast-message';
import { store } from './src/app/store';
import { queryClient, persister } from './src/services/queryClient';
import { Navigation } from './src/navigation';
import { LockScreen } from './src/features/auth/LockScreen';
import { ThemeProvider } from './src/contexts/ThemeContext';
import { useAutoLock } from './src/hooks/useAutoLock';
import { useAppDispatch } from './src/app/hooks';
import { setUser, lockApp } from './src/features/auth/authSlice';
import { authService } from './src/services/auth.service';
import { useBiometrics } from './src/hooks/useBiometrics';

const AppContent: React.FC = () => {
  const dispatch = useAppDispatch();
  const { resetTimer } = useAutoLock();
  const { checkBiometrics, authenticate } = useBiometrics();

  useEffect(() => {
    const initAuth = async () => {
      const token = authService.getStoredToken();
      const user = authService.getStoredUser();

      if (token && user) {
        dispatch(setUser(user));
        dispatch(lockApp());

        const biometricsAvailable = await checkBiometrics();
        if (biometricsAvailable) {
          const success = await authenticate();
          if (!success) {
            dispatch(lockApp());
          }
        }
      }
    };

    initAuth();
  }, []);

  return (
    <GestureHandlerRootView
      style={{ flex: 1 }}
      onTouchStart={resetTimer}
      onTouchMove={resetTimer}
    >
      <NavigationContainer>
        <Navigation />
        <LockScreen />
        <Toast />
      </NavigationContainer>
    </GestureHandlerRootView>
  );
};

function App(): React.JSX.Element {
  return (
    <Provider store={store}>
      <PersistQueryClientProvider
        client={queryClient}
        persistOptions={{ persister }}
      >
        <ThemeProvider>
          <AppContent />
        </ThemeProvider>
      </PersistQueryClientProvider>
    </Provider>
  );
}

export default App;
