import { CartItem } from '../types';

const STORAGE_KEY = 'mhmart_cart';

export const getCartFromStorage = (): CartItem[] => {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    return stored ? JSON.parse(stored) : [];
  } catch (error) {
    console.error("Failed to parse cart from local storage", error);
    return [];
  }
};

export const saveCartToStorage = (cart: CartItem[]) => {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(cart));
  } catch (error) {
    console.error("Failed to save cart to local storage", error);
  }
};

export const clearCartStorage = () => {
  localStorage.removeItem(STORAGE_KEY);
};