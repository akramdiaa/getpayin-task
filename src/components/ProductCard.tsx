import React from 'react';
import { View, Text, Image, TouchableOpacity } from 'react-native';
import { Product } from '../types';
import { useTheme } from '../contexts/ThemeContext';

interface ProductCardProps {
  product: Product;
  onPress?: () => void;
  onDelete?: () => void;
  showDelete?: boolean;
}

export const ProductCard: React.FC<ProductCardProps> = ({
  product,
  onPress,
  onDelete,
  showDelete = false,
}) => {
  const { isDark } = useTheme();

  const bgColor = isDark ? 'bg-gray-800' : 'bg-white';
  const textColor = isDark ? 'text-white' : 'text-gray-900';
  const secondaryTextColor = isDark ? 'text-gray-400' : 'text-gray-600';

  return (
    <TouchableOpacity
      onPress={onPress}
      className={`${bgColor} rounded-xl p-4 mb-3 shadow-sm flex-row active:opacity-70`}
      activeOpacity={0.7}
    >
      <Image
        source={{ uri: product.thumbnail }}
        className="w-20 h-20 rounded-lg"
        resizeMode="cover"
      />
      <View className="flex-1 ml-4">
        <Text
          className={`text-base font-semibold ${textColor}`}
          numberOfLines={2}
        >
          {product.title}
        </Text>
        <Text
          className={`text-sm ${secondaryTextColor} mt-1`}
          numberOfLines={1}
        >
          {product.brand}
        </Text>
        <Text className="text-lg font-bold text-blue-600 dark:text-blue-400 mt-1">
          {product.price} EGP
        </Text>
      </View>
      {showDelete && onDelete && (
        <TouchableOpacity
          onPress={e => {
            e.stopPropagation();
            onDelete();
          }}
          className="bg-red-500 px-4 py-2 rounded-lg self-center"
        >
          <Text className="text-white font-semibold">Delete</Text>
        </TouchableOpacity>
      )}
    </TouchableOpacity>
  );
};
