import { useState, useCallback } from 'react';
import ReactNativeBiometrics from 'react-native-biometrics';

const rnBiometrics = new ReactNativeBiometrics({
  allowDeviceCredentials: true,
});

export const useBiometrics = () => {
  const [isAvailable, setIsAvailable] = useState<boolean>(false);
  const [biometryType, setBiometryType] = useState<string | null>(null);

  const checkBiometrics = useCallback(async () => {
    try {
      const { available, biometryType: type } =
        await rnBiometrics.isSensorAvailable();
      setIsAvailable(available);
      setBiometryType(type || null);
      return available;
    } catch (error) {
      setIsAvailable(false);
      return false;
    }
  }, []);

  const authenticate = useCallback(async (): Promise<boolean> => {
    try {
      const { success } = await rnBiometrics.simplePrompt({
        promptMessage: 'Unlock GetPayIn Store',
        cancelButtonText: 'Use Password',
      });
      return success;
    } catch (error) {
      return false;
    }
  }, []);

  return {
    isAvailable,
    biometryType,
    checkBiometrics,
    authenticate,
  };
};
