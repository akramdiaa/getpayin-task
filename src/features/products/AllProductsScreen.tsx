import React, { useState } from 'react';
import {
  View,
  Text,
  RefreshControl,
  Alert,
  TouchableOpacity,
  ActivityIndicator,
} from 'react-native';
import { FlashList } from '@shopify/flash-list';
import {
  useInfiniteQuery,
  useMutation,
  useQueryClient,
} from '@tanstack/react-query';
import { useAppSelector } from '@app/hooks';
import { productsService } from '@services/products.service';
import { ProductCard } from '@components/ProductCard';
import { ProductModal } from '@components/ProductModal';
import { OfflineBanner } from '@components/OfflineBanner';
import { useTheme } from '../../contexts/ThemeContext';
import { Product } from '../../types';
import Toast from 'react-native-toast-message';

const ITEMS_PER_PAGE = 10;

export const AllProductsScreen: React.FC = () => {
  const queryClient = useQueryClient();
  const { isSuperadmin } = useAppSelector(state => state.auth);
  const { isDark, toggleTheme } = useTheme();
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [modalVisible, setModalVisible] = useState(false);

  const {
    data,
    isLoading,
    refetch,
    isRefetching,
    fetchNextPage,
    hasNextPage,
    isFetchingNextPage,
  } = useInfiniteQuery({
    queryKey: ['products'],
    queryFn: async ({ pageParam = 0 }) => {
      const result = await productsService.getAllProducts(
        ITEMS_PER_PAGE,
        pageParam,
      );
      return result;
    },
    getNextPageParam: (lastPage, pages) => {
      if (!lastPage?.products || !pages || pages.length === 0) {
        return undefined;
      }
      const totalLoaded = pages.reduce(
        (acc, page) => acc + (page?.products?.length || 0),
        0,
      );
      return totalLoaded < lastPage.total ? totalLoaded : undefined;
    },
    initialPageParam: 0,
  });

  const deleteMutation = useMutation({
    mutationFn: productsService.deleteProduct,
    onSuccess: (data, productId) => {
      if (data?.isDeleted) {
        queryClient.setQueryData(['products'], (old: any) => {
          if (!old) return old;
          return {
            ...old,
            pages: old.pages.map((page: any) => ({
              ...page,
              products: page.products.filter(
                (p: Product) => p.id !== productId,
              ),
            })),
          };
        });
        Toast.show({
          type: 'success',
          text1: 'Product Deleted',
          text2: 'Product has been removed successfully',
        });
      } else {
        Toast.show({
          type: 'info',
          text1: 'Delete Simulated',
          text2: 'Product marked as deleted (API simulation)',
        });
      }
    },
    onError: () => {
      Toast.show({
        type: 'error',
        text1: 'Delete Failed',
        text2: 'Failed to delete product. Please try again.',
      });
    },
  });

  const handleDelete = (product: Product) => {
    Alert.alert(
      'Delete Product',
      `Are you sure you want to delete "${product.title}"?`,
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Delete',
          style: 'destructive',
          onPress: () => deleteMutation.mutate(product.id),
        },
      ],
    );
  };

  const handleProductPress = (product: Product) => {
    setSelectedProduct(product);
    setModalVisible(true);
  };

  const handleCloseModal = () => {
    setModalVisible(false);
    setTimeout(() => setSelectedProduct(null), 300);
  };

  const bgColor = isDark ? 'bg-gray-900' : 'bg-gray-50';
  const textColor = isDark ? 'text-white' : 'text-gray-900';

  // Flatten all pages into a single array
  const allProducts = data?.pages?.flatMap(page => page?.products || []) || [];
  const totalProducts = data?.pages?.[0]?.total || 0;

  const handleLoadMore = () => {
    if (hasNextPage && !isFetchingNextPage) {
      fetchNextPage();
    }
  };

  if (isLoading || !data) {
    return (
      <View className={`flex-1 ${bgColor} justify-center items-center`}>
        <ActivityIndicator size="large" color={isDark ? '#fff' : '#000'} />
        <Text className={`${textColor} mt-4`}>Loading products...</Text>
      </View>
    );
  }

  return (
    <View className={`flex-1 ${bgColor}`}>
      <OfflineBanner />

      {/* Theme Toggle Button */}
      <View className="absolute top-2 right-2 z-10">
        <TouchableOpacity
          onPress={toggleTheme}
          className={`w-12 h-12 rounded-full items-center justify-center ${
            isDark ? 'bg-gray-800' : 'bg-white'
          } shadow-lg`}
        >
          <Text className="text-2xl">{isDark ? '☀️' : '🌙'}</Text>
        </TouchableOpacity>
      </View>

      <FlashList
        data={allProducts}
        renderItem={({ item }) => (
          <ProductCard
            product={item}
            onPress={() => handleProductPress(item)}
            showDelete={isSuperadmin}
            onDelete={() => handleDelete(item)}
          />
        )}
        contentContainerStyle={{ padding: 16, paddingTop: 60 }}
        refreshControl={
          <RefreshControl refreshing={isRefetching} onRefresh={refetch} />
        }
        onEndReached={handleLoadMore}
        onEndReachedThreshold={0.5}
        ListFooterComponent={
          isFetchingNextPage ? (
            <View className="py-4 items-center">
              <ActivityIndicator
                size="small"
                color={isDark ? '#fff' : '#000'}
              />
              <Text className={`${textColor} text-sm mt-2`}>
                Loading more...
              </Text>
            </View>
          ) : hasNextPage ? (
            <View className="py-4 items-center">
              <Text className={`${textColor} text-sm opacity-50`}>
                Showing {allProducts.length} of {totalProducts} products
              </Text>
            </View>
          ) : (
            <View className="py-4 items-center">
              <Text className={`${textColor} text-sm opacity-50`}>
                All {totalProducts} products loaded
              </Text>
            </View>
          )
        }
        ListEmptyComponent={
          <View className="items-center justify-center py-20">
            <Text className={`${textColor} text-lg`}>No products found</Text>
          </View>
        }
      />

      <ProductModal
        visible={modalVisible}
        product={selectedProduct}
        onClose={handleCloseModal}
      />
    </View>
  );
};
