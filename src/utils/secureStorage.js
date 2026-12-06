import { Platform } from 'react-native';
import * as SecureStore from 'expo-secure-store';

export async function getSecureItem(key) {
  if (Platform.OS === 'web') {
    try {
      return typeof localStorage === 'undefined' ? null : localStorage.getItem(key);
    } catch (error) {
      console.error('Local storage is unavailable:', error);
      return null;
    }
  }

  return SecureStore.getItemAsync(key);
}

export async function setSecureItem(key, value) {
  if (Platform.OS === 'web') {
    try {
      if (typeof localStorage === 'undefined') {
        return;
      }

      if (value == null) {
        localStorage.removeItem(key);
      } else {
        localStorage.setItem(key, value);
      }
    } catch (error) {
      console.error('Local storage is unavailable:', error);
    }
    return;
  }

  if (value == null) {
    await SecureStore.deleteItemAsync(key);
  } else {
    await SecureStore.setItemAsync(key, value);
  }
}
