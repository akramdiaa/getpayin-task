import React from 'react';
import { TextInput, TextInputProps, View, Text } from 'react-native';

interface InputProps extends TextInputProps {
  label?: string;
  error?: string;
}

export const Input: React.FC<InputProps> = ({ label, error, ...props }) => {
  return (
    <View className="mb-4">
      {label && <Text className="text-gray-700 font-medium mb-2">{label}</Text>}
      <TextInput
        {...props}
        className={`bg-gray-100 px-4 py-3 rounded-xl text-base ${
          error ? 'border-2 border-red-500' : ''
        }`}
        placeholderTextColor="#9CA3AF"
      />
      {error && <Text className="text-red-500 text-sm mt-1">{error}</Text>}
    </View>
  );
};
