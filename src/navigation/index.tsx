import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { TouchableOpacity, Text, Alert, View } from 'react-native';
import {
  LogOut as LogOutIcon,
  ShoppingBag,
  Smartphone,
} from 'lucide-react-native';
import { LoginScreen } from '@features/auth/LoginScreen';
import { AllProductsScreen } from '@features/products/AllProductsScreen';
import { CategoryScreen } from '@features/category/CategoryScreen';
import { useAppDispatch, useAppSelector } from '@app/hooks';
import { useTheme } from '../contexts/ThemeContext';
import { clearUser } from '@features/auth/authSlice';
import { authService } from '@services/auth.service';
import Toast from 'react-native-toast-message';

const Stack = createNativeStackNavigator();
const Tab = createBottomTabNavigator();

const MainTabs: React.FC = () => {
  const dispatch = useAppDispatch();
  const { isDark } = useTheme();

  const handleLogout = async () => {
    Alert.alert('Sign Out', 'Are you sure you want to sign out?', [
      { text: 'Cancel', style: 'cancel' },
      {
        text: 'Sign Out',
        style: 'destructive',
        onPress: async () => {
          try {
            await authService.logout();
            dispatch(clearUser());
            Toast.show({
              type: 'success',
              text1: 'Signed Out',
              text2: 'You have been signed out successfully',
            });
          } catch (error) {
            Toast.show({
              type: 'error',
              text1: 'Sign Out Failed',
              text2: 'An error occurred while signing out',
            });
          }
        },
      },
    ]);
  };

  const tabBarBgColor = isDark ? '#1F2937' : '#FFFFFF';
  const headerBgColor = isDark ? '#111827' : '#FFFFFF';
  const textColor = isDark ? '#FFFFFF' : '#000000';

  return (
    <Tab.Navigator
      screenOptions={{
        tabBarActiveTintColor: '#3B82F6',
        tabBarInactiveTintColor: isDark ? '#9CA3AF' : '#8E8E93',
        tabBarStyle: {
          backgroundColor: tabBarBgColor,
          borderTopColor: isDark ? '#374151' : '#E5E7EB',
        },
        headerStyle: { backgroundColor: headerBgColor },
        headerTintColor: textColor,
        headerShadowVisible: true,
      }}
    >
      <Tab.Screen
        name="AllProducts"
        component={AllProductsScreen}
        options={{
          title: 'All Products',
          tabBarLabel: 'Products',
          tabBarIcon: ({ color, size }) => (
            <ShoppingBag color={color} size={size ?? 20} strokeWidth={1.6} />
          ),
        }}
      />
      <Tab.Screen
        name="Category"
        component={CategoryScreen}
        options={{
          title: 'Smartphones',
          tabBarLabel: 'Smartphones',
          tabBarIcon: ({ color, size }) => (
            <Smartphone color={color} size={size ?? 20} strokeWidth={1.6} />
          ),
        }}
      />
      <Tab.Screen
        name="SignOut"
        component={View}
        options={{
          tabBarLabel: 'Sign Out',
          tabBarIcon: ({ color, size }) => (
            <LogOutIcon color={color} size={size ?? 20} strokeWidth={1.6} />
          ),
          tabBarButton: props => (
            <TouchableOpacity
              onPress={handleLogout}
              style={props.style}
              className="flex-1 items-center justify-center"
            >
              <LogOutIcon color="#EF4444" size={20} strokeWidth={1.6} />
              <Text className="text-red-500 font-semibold text-xs mt-1">
                Sign Out
              </Text>
            </TouchableOpacity>
          ),
        }}
        listeners={{
          tabPress: e => {
            e.preventDefault();
          },
        }}
      />
    </Tab.Navigator>
  );
};

export const Navigation: React.FC = () => {
  const { isAuthenticated } = useAppSelector(state => state.auth);

  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      {!isAuthenticated ? (
        <Stack.Screen name="Login" component={LoginScreen} />
      ) : (
        <Stack.Screen name="Main" component={MainTabs} />
      )}
    </Stack.Navigator>
  );
};
