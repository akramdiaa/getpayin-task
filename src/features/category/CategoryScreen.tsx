import React, { useState } from 'react';
import {
  View,
  Text,
  RefreshControl,
  ActivityIndicator,
  Alert,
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
import { SELECTED_CATEGORY } from '@utils/constants';
import Toast from 'react-native-toast-message';

const ITEMS_PER_PAGE = 10;

export const CategoryScreen: React.FC = () => {
  const queryClient = useQueryClient();
  const { isSuperadmin } = useAppSelector(state => state.auth);
  const { isDark } = useTheme();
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
    queryKey: ['category', SELECTED_CATEGORY],
    queryFn: async ({ pageParam = 0 }) => {
      const result = await productsService.getCategoryProducts(
        SELECTED_CATEGORY,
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
        queryClient.setQueryData(
          ['category', SELECTED_CATEGORY],
          (old: any) => {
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
          },
        );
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
  const headerBgColor = isDark ? 'bg-gray-800' : 'bg-white';
  const textColor = isDark ? 'text-white' : 'text-gray-900';
  const secondaryTextColor = isDark ? 'text-gray-400' : 'text-gray-600';
  const borderColor = isDark ? 'border-gray-700' : 'border-gray-200';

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
        <Text className={`${secondaryTextColor} mt-4`}>
          Loading {SELECTED_CATEGORY}...
        </Text>
      </View>
    );
  }

  return (
    <View className={`flex-1 ${bgColor}`}>
      <OfflineBanner />
      <View className={`${headerBgColor} px-4 py-3 border-b ${borderColor}`}>
        <Text className={`text-lg font-bold ${textColor} capitalize`}>
          {SELECTED_CATEGORY}
        </Text>
        <Text className={`text-sm ${secondaryTextColor}`}>
          {totalProducts} products
        </Text>
      </View>
      <FlashList
        data={allProducts}
        renderItem={({ item }) => (
          <ProductCard
            product={item}
            onPress={() => handleProductPress(item)}
            onDelete={isSuperadmin ? () => handleDelete(item) : undefined}
          />
        )}
        contentContainerStyle={{ padding: 16 }}
        keyExtractor={item => item.id.toString()}
        onEndReached={handleLoadMore}
        onEndReachedThreshold={0.5}
        refreshControl={
          <RefreshControl refreshing={isRefetching} onRefresh={refetch} />
        }
        ListFooterComponent={
          isFetchingNextPage ? (
            <View className="py-4 items-center">
              <ActivityIndicator
                size="small"
                color={isDark ? '#fff' : '#000'}
              />
              <Text className={`${secondaryTextColor} mt-2 text-sm`}>
                Loading more...
              </Text>
            </View>
          ) : hasNextPage ? (
            <View className="py-4 items-center">
              <Text className={`${secondaryTextColor} text-sm`}>
                Showing {allProducts.length} of {totalProducts} products
              </Text>
            </View>
          ) : allProducts.length > 0 ? (
            <View className="py-4 items-center">
              <Text className={`${secondaryTextColor} text-sm`}>
                All products loaded ({allProducts.length})
              </Text>
            </View>
          ) : null
        }
        ListEmptyComponent={
          <View className="items-center justify-center py-20">
            <Text className={`${secondaryTextColor} text-lg`}>
              No products in this category
            </Text>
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
