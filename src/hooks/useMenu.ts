import { useState, useEffect, useCallback } from 'react';
import { fetchMenuItems } from '../services/squareCatalog';
import { MenuItem } from '../types/menu';

type MenuState =
  | { status: 'loading' }
  | { status: 'error'; message: string }
  | { status: 'success'; items: MenuItem[] };

export function useMenu() {
  const [state, setState] = useState<MenuState>({ status: 'loading' });

  const load = useCallback(async () => {
    setState({ status: 'loading' });
    try {
      const items = await fetchMenuItems();
      setState({ status: 'success', items });
    } catch (e) {
      setState({ status: 'error', message: e instanceof Error ? e.message : 'Unknown error' });
    }
  }, []);

  useEffect(() => { load(); }, [load]);

  return { ...state, refresh: load };
}
