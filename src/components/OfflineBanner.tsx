import React, { useEffect, useRef } from 'react';
import { View, Text } from 'react-native';
import { useNetworkStatus } from '@hooks/useNetworkStatus';
import Toast from 'react-native-toast-message';
import { WifiOff } from 'lucide-react-native';

export const OfflineBanner: React.FC = () => {
  const isConnected = useNetworkStatus();
  const prevConnected = useRef(isConnected);

  useEffect(() => {
    if (prevConnected.current !== isConnected) {
      if (!isConnected) {
        Toast.show({
          type: 'error',
          text1: 'No Internet Connection',
          text2: 'You are offline. Showing cached data.',
          position: 'top',
          visibilityTime: 3000,
        });
      } else {
        Toast.show({
          type: 'success',
          text1: 'Back Online',
          text2: 'Internet connection restored.',
          position: 'top',
          visibilityTime: 2000,
        });
      }
      prevConnected.current = isConnected;
    }
  }, [isConnected]);

  if (isConnected) return null;

  return (
    <View className="bg-yellow-500 py-2 px-4">
      <View className="flex-row items-center justify-center">
        <WifiOff color="#FFFFFF" size={18} strokeWidth={1.8} />
        <Text className="text-white text-center font-medium ml-2">
          You are offline. Showing cached data.
        </Text>
      </View>
    </View>
  );
};
