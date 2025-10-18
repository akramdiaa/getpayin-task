import React from 'react';
import {
  View,
  Text,
  Modal,
  Image,
  ScrollView,
  TouchableOpacity,
} from 'react-native';
import { Product } from '../types';
import { useTheme } from '../contexts/ThemeContext';
import { Star, X } from 'lucide-react-native';

interface ProductModalProps {
  visible: boolean;
  product: Product | null;
  onClose: () => void;
}

export const ProductModal: React.FC<ProductModalProps> = ({
  visible,
  product,
  onClose,
}) => {
  const { isDark } = useTheme();

  if (!product) return null;

  const bgColor = isDark ? 'bg-gray-900' : 'bg-white';
  const textColor = isDark ? 'text-white' : 'text-gray-900';
  const secondaryTextColor = isDark ? 'text-gray-400' : 'text-gray-600';
  const borderColor = isDark ? 'border-gray-700' : 'border-gray-200';
  const iconColor = isDark ? '#F9FAFB' : '#1F2937';

  return (
    <Modal
      visible={visible}
      transparent
      animationType="slide"
      onRequestClose={onClose}
    >
      <View className="flex-1 justify-end bg-black/50">
        <View className={`${bgColor} rounded-t-3xl max-h-[85%]`}>
          {/* Header */}
          <View
            className={`flex-row items-center justify-between p-4 border-b ${borderColor}`}
          >
            <Text className={`text-lg font-bold ${textColor}`}>
              Product Details
            </Text>
            <TouchableOpacity
              onPress={onClose}
              className="w-10 h-10 items-center justify-center rounded-full bg-gray-200 dark:bg-gray-700"
            >
              <X color={iconColor} size={20} strokeWidth={1.8} />
            </TouchableOpacity>
          </View>

          <ScrollView className="p-4" showsVerticalScrollIndicator={false}>
            {/* Images */}
            <ScrollView
              horizontal
              showsHorizontalScrollIndicator={false}
              className="mb-4"
            >
              {product.images?.map((image, index) => (
                <Image
                  key={index}
                  source={{ uri: image }}
                  className="w-80 h-80 rounded-2xl mr-3"
                  resizeMode="cover"
                />
              ))}
            </ScrollView>

            {/* Title and Brand */}
            <Text className={`text-2xl font-bold ${textColor} mb-2`}>
              {product.title}
            </Text>
            <Text className={`text-lg ${secondaryTextColor} mb-4`}>
              {product.brand}
            </Text>

            {/* Price and Rating */}
            <View className="flex-row items-center justify-between mb-6">
              <View>
                <Text
                  className={`text-3xl font-bold text-blue-600 dark:text-blue-400`}
                >
                  {product.price} EGP
                </Text>
                {product.discountPercentage > 0 && (
                  <Text className="text-sm text-green-600 dark:text-green-400">
                    {product.discountPercentage}% off
                  </Text>
                )}
              </View>
              <View className="flex-row items-center">
                <Star
                  color="#FACC15"
                  fill="#FACC15"
                  size={22}
                  strokeWidth={1.2}
                  style={{ marginRight: 4 }}
                />
                <Text className={`text-lg font-semibold ${textColor}`}>
                  {product.rating}
                </Text>
              </View>
            </View>

            {/* Stock Status */}
            <View
              className={`p-3 rounded-lg mb-4 ${
                product.stock > 10
                  ? 'bg-green-100 dark:bg-green-900/30'
                  : 'bg-orange-100 dark:bg-orange-900/30'
              }`}
            >
              <Text
                className={`text-sm font-semibold ${
                  product.stock > 10
                    ? 'text-green-800 dark:text-green-300'
                    : 'text-orange-800 dark:text-orange-300'
                }`}
              >
                {product.stock > 10
                  ? `In Stock (${product.stock} available)`
                  : `Low Stock (${product.stock} left)`}
              </Text>
            </View>

            {/* Description */}
            <View className="mb-4">
              <Text className={`text-lg font-semibold ${textColor} mb-2`}>
                Description
              </Text>
              <Text className={`text-base ${secondaryTextColor} leading-6`}>
                {product.description}
              </Text>
            </View>

            {/* Details Grid */}
            <View className="mb-6">
              <Text className={`text-lg font-semibold ${textColor} mb-3`}>
                Details
              </Text>
              <View className="space-y-2">
                <DetailRow
                  label="Category"
                  value={product.category}
                  isDark={isDark}
                />
                <DetailRow
                  label="SKU"
                  value={product.sku || ' '}
                  isDark={isDark}
                />
                <DetailRow
                  label="Weight"
                  value={`${product.weight}g`}
                  isDark={isDark}
                />
                <DetailRow
                  label="Dimensions"
                  value={`${product.dimensions?.width} × ${product.dimensions?.height} × ${product.dimensions?.depth} cm`}
                  isDark={isDark}
                />
                <DetailRow
                  label="Warranty"
                  value={product.warrantyInformation || ' '}
                  isDark={isDark}
                />
                <DetailRow
                  label="Shipping"
                  value={product.shippingInformation || ' '}
                  isDark={isDark}
                />
                <DetailRow
                  label="Return Policy"
                  value={product.returnPolicy || ' '}
                  isDark={isDark}
                />
              </View>
            </View>

            {/* Tags */}
            {product.tags && product.tags.length > 0 && (
              <View className="mb-6">
                <Text className={`text-lg font-semibold ${textColor} mb-2`}>
                  Tags
                </Text>
                <View className="flex-row flex-wrap">
                  {product.tags.map((tag, index) => (
                    <View
                      key={index}
                      className={`px-3 py-1 rounded-full mr-2 mb-2 ${
                        isDark ? 'bg-gray-700' : 'bg-gray-200'
                      }`}
                    >
                      <Text
                        className={`text-sm ${
                          isDark ? 'text-gray-300' : 'text-gray-700'
                        }`}
                      >
                        #{tag}
                      </Text>
                    </View>
                  ))}
                </View>
              </View>
            )}

            {/* Reviews */}
            {product.reviews && product.reviews.length > 0 && (
              <View className="mb-6">
                <Text className={`text-lg font-semibold ${textColor} mb-3`}>
                  Reviews
                </Text>
                {product.reviews.map((review, index) => (
                  <View
                    key={index}
                    className={`p-4 rounded-lg mb-3 ${
                      isDark ? 'bg-gray-800' : 'bg-gray-100'
                    }`}
                  >
                    <View className="flex-row items-center justify-between mb-2">
                      <Text className={`font-semibold ${textColor}`}>
                        {review.reviewerName}
                      </Text>
                      <View className="flex-row items-center">
                        <Star
                          color="#FACC15"
                          fill="#FACC15"
                          size={18}
                          strokeWidth={1.2}
                          style={{ marginRight: 4 }}
                        />
                        <Text className={`${textColor}`}>{review.rating}</Text>
                      </View>
                    </View>
                    <Text className={`${secondaryTextColor} text-sm mb-1`}>
                      {review.comment}
                    </Text>
                    <Text className={`text-xs ${secondaryTextColor}`}>
                      {new Date(review.date).toLocaleDateString()}
                    </Text>
                  </View>
                ))}
              </View>
            )}
          </ScrollView>
        </View>
      </View>
    </Modal>
  );
};

const DetailRow: React.FC<{
  label: string;
  value: string;
  isDark: boolean;
}> = ({ label, value, isDark }) => (
  <View
    className={`flex-row justify-between py-2 border-b ${
      isDark ? 'border-gray-700' : 'border-gray-200'
    }`}
  >
    <Text
      className={`font-medium ${isDark ? 'text-gray-400' : 'text-gray-600'}`}
    >
      {label}
    </Text>
    <Text
      className={`flex-1 text-right ${isDark ? 'text-white' : 'text-gray-900'}`}
    >
      {value}
    </Text>
  </View>
);
