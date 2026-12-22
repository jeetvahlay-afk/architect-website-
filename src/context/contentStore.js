import { createContext, useContext } from 'react';

export const ContentStoreContext = createContext(null);

export function useContentStore() {
  const ctx = useContext(ContentStoreContext);
  if (!ctx) {
    throw new Error('useContentStore must be used inside ContentStoreProvider');
  }
  return ctx;
}
