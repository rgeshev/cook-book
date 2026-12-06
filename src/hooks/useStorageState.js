import { useCallback, useEffect, useReducer } from 'react';
import { getSecureItem, setSecureItem } from '../utils/secureStorage';

function useAsyncState(initialValue = [true, null]) {
  return useReducer((_state, action = null) => [false, action], initialValue);
}

export function useStorageState(key) {
  const [state, setState] = useAsyncState();

  useEffect(() => {
    let cancelled = false;

    getSecureItem(key)
      .then((value) => {
        if (!cancelled) {
          setState(value);
        }
      })
      .catch((error) => {
        console.error('Failed to read secure session:', error);
        if (!cancelled) {
          setState(null);
        }
      });

    return () => {
      cancelled = true;
    };
  }, [key, setState]);

  const setValue = useCallback(
    (value) => {
      setState(value);
      return setSecureItem(key, value);
    },
    [key, setState]
  );

  return [state, setValue];
}
