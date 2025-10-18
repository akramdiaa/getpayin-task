import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  Modal,
  TouchableOpacity,
  ActivityIndicator,
} from 'react-native';
import { useAppDispatch, useAppSelector } from '@app/hooks';
import { unlockApp } from './authSlice';
import { useBiometrics } from '@hooks/useBiometrics';
import { Input } from '@components/Input';
import { Button } from '@components/Button';
import { authService } from '@services/auth.service';
import { Lock as LockIcon } from 'lucide-react-native';

export const LockScreen: React.FC = () => {
  const dispatch = useAppDispatch();
  const { isLocked } = useAppSelector(state => state.auth);
  const { isAvailable, checkBiometrics, authenticate } = useBiometrics();
  const [showPasswordFallback, setShowPasswordFallback] = useState(false);
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (isLocked) {
      checkBiometrics().then(available => {
        if (available) {
          handleBiometricAuth();
        } else {
          setShowPasswordFallback(true);
        }
      });
    }
  }, [isLocked]);

  const handleBiometricAuth = async () => {
    const success = await authenticate();
    if (success) {
      dispatch(unlockApp());
    } else {
      setShowPasswordFallback(true);
    }
  };

  const handlePasswordAuth = async () => {
    setLoading(true);
    try {
      const user = authService.getStoredUser();
      if (user && password.length > 0) {
        dispatch(unlockApp());
        setPassword('');
        setShowPasswordFallback(false);
      }
    } catch (error) {
      console.error('Password auth failed', error);
    } finally {
      setLoading(false);
    }
  };

  if (!isLocked) return null;

  return (
    <Modal visible={isLocked} animationType="fade" transparent>
      <View className="flex-1 bg-black/90 justify-center items-center px-6">
        <View className="bg-white rounded-3xl p-8 w-full max-w-sm">
          <View className="items-center mb-2">
            <LockIcon color="#1F2937" size={42} strokeWidth={1.6} />
          </View>
          <Text className="text-2xl font-bold text-center mb-2">
            App Locked
          </Text>
          <Text className="text-gray-600 text-center mb-6">
            Unlock to continue
          </Text>

          {showPasswordFallback ? (
            <View>
              <Input
                placeholder="Enter password"
                value={password}
                onChangeText={setPassword}
                secureTextEntry
              />
              <Button
                title="Unlock"
                onPress={handlePasswordAuth}
                loading={loading}
              />
              {isAvailable && (
                <TouchableOpacity
                  onPress={handleBiometricAuth}
                  className="mt-4"
                >
                  <Text className="text-blue-500 text-center font-semibold">
                    Use Biometrics
                  </Text>
                </TouchableOpacity>
              )}
            </View>
          ) : (
            <View className="items-center">
              <ActivityIndicator size="large" color="#007AFF" />
              <Text className="text-gray-600 mt-4">
                Waiting for biometric...
              </Text>
              <TouchableOpacity
                onPress={() => setShowPasswordFallback(true)}
                className="mt-4"
              >
                <Text className="text-blue-500 font-semibold">
                  Use Password
                </Text>
              </TouchableOpacity>
            </View>
          )}
        </View>
      </View>
    </Modal>
  );
};
