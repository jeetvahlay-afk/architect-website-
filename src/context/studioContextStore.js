import { createContext, useContext } from 'react';

export const StudioContext = createContext(null);

/**
 * Consumes studio navigation, service accordion, and consultation form state.
 */
export function useStudio() {
  const ctx = useContext(StudioContext);
  if (!ctx) {
    throw new Error('useStudio must be used inside StudioProvider');
  }
  return ctx;
}
