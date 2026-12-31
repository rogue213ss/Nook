import { useEffect, useState } from 'react';
import { AppState, type AppStateStatus } from 'react-native';

/**
 * Returns true when the app is in the foreground ('active').
 * Used to pause looping animations in the background and cleanly
 * restart them when returning to the app on Android.
 */
export function useAppActive(): boolean {
  const [isActive, setIsActive] = useState<boolean>(
    () => AppState.currentState === 'active' || AppState.currentState === 'unknown',
  );

  useEffect(() => {
    const subscription = AppState.addEventListener('change', (nextState: AppStateStatus) => {
      setIsActive(nextState === 'active');
    });
    return () => subscription.remove();
  }, []);

  return isActive;
}
