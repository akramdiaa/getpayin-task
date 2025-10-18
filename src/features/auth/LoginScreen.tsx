import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  TouchableOpacity,
} from 'react-native';
import { useMutation } from '@tanstack/react-query';
import { useAppDispatch } from '@app/hooks';
import { setUser } from './authSlice';
import { authService } from '@services/auth.service';
import { useBiometrics } from '@hooks/useBiometrics';
import { Input } from '@components/Input';
import { Button } from '@components/Button';
import Toast from 'react-native-toast-message';
import { Fingerprint } from 'lucide-react-native';

export const LoginScreen: React.FC = () => {
  const dispatch = useAppDispatch();
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const { checkBiometrics, authenticate } = useBiometrics();
  const [biometricsEnabled, setBiometricsEnabled] = useState(false);

  useEffect(() => {
    checkBiometrics().then(available => {
      setBiometricsEnabled(available);
    });
  }, []);

  const loginMutation = useMutation({
    mutationFn: authService.login,
    onSuccess: data => {
      dispatch(setUser(data));

      Toast.show({
        type: 'success',
        text1: 'Login Successful',
        text2: `Welcome back, ${data.firstName}!`,
      });
    },
    onError: (error: any) => {
      Toast.show({
        type: 'error',
        text1: 'Login Failed',
        text2: error.response?.data?.message || 'Invalid credentials',
      });
    },
  });

  const handleLogin = () => {
    if (!username || !password) {
      Toast.show({
        type: 'error',
        text1: 'Validation Error',
        text2: 'Please enter both username and password',
      });
      return;
    }
    loginMutation.mutate({ username, password });
  };

  const handleBiometricLogin = async () => {
    const success = await authenticate();
    if (success) {
      // Simulate biometric login with pre-saved credentials
      // In production, you'd retrieve stored credentials securely
      Toast.show({
        type: 'info',
        text1: 'Biometric Login',
        text2: 'Authenticating with stored credentials...',
      });

      // Simulate login with default user (emilys)
      loginMutation.mutate({ username: 'emilys', password: 'emilyspass' });
    } else {
      Toast.show({
        type: 'error',
        text1: 'Authentication Failed',
        text2: 'Biometric authentication was cancelled or failed',
      });
    }
  };

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      className="flex-1 bg-white"
    >
      <ScrollView
        contentContainerStyle={{ flexGrow: 1 }}
        keyboardShouldPersistTaps="handled"
      >
        <View className="flex-1 justify-center px-6">
          <View className="items-center mb-12">
            <Text className="text-4xl font-bold text-gray-900 mb-2">
              Welcome
            </Text>
            <Text className="text-lg text-gray-600">
              Sign in to GetPayIn Store
            </Text>
          </View>

          <View className="mb-6">
            <Input
              label="Username"
              placeholder="Enter username"
              value={username}
              onChangeText={setUsername}
              autoCapitalize="none"
              autoCorrect={false}
            />
            <Input
              label="Password"
              placeholder="Enter password"
              value={password}
              onChangeText={setPassword}
              secureTextEntry
            />
          </View>

          <Button
            title="Sign In"
            onPress={handleLogin}
            loading={loginMutation.isPending}
          />

          {biometricsEnabled && (
            <View className="mt-4">
              <View className="flex-row items-center mb-3">
                <View className="flex-1 h-px bg-gray-300" />
                <Text className="mx-4 text-gray-500 text-sm">OR</Text>
                <View className="flex-1 h-px bg-gray-300" />
              </View>

              <TouchableOpacity
                onPress={handleBiometricLogin}
                disabled={loginMutation.isPending}
                className="bg-gray-100 py-4 rounded-xl items-center border border-gray-300"
              >
                <Fingerprint
                  color="#1F2937"
                  size={32}
                  strokeWidth={1.6}
                  style={{ marginBottom: 8 }}
                />
                <Text className="text-gray-900 font-semibold text-base">
                  Login with Biometrics
                </Text>
                <Text className="text-gray-600 text-xs mt-1">
                  Quick login with fingerprint or Face ID
                </Text>
              </TouchableOpacity>
            </View>
          )}

          <View className="mt-6 p-4 bg-blue-50 rounded-xl">
            <Text className="text-sm text-gray-700 text-center">
              Test Credentials:{'\n'}
              <Text className="font-semibold">emilys</Text> /{' '}
              <Text className="font-semibold">emilyspass</Text>
            </Text>
          </View>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
};
