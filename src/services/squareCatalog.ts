import { MenuItem } from '../types/menu';

const BASE_URL = process.env.EXPO_PUBLIC_SQUARE_ENV === 'production'
  ? 'https://connect.squareup.com/v2'
  : 'https://connect.squareupsandbox.com/v2';

const ACCESS_TOKEN = process.env.EXPO_PUBLIC_SQUARE_ACCESS_TOKEN ?? '';
const LOCATION_ID  = process.env.EXPO_PUBLIC_SQUARE_LOCATION_ID  ?? '';

type SquareMoney = { amount: number; currency: string };

type SquareCatalogItemVariation = {
  type: 'ITEM_VARIATION';
  id: string;
  item_variation_data?: {
    name: string;
    price_money?: SquareMoney;
  };
};

type SquareCatalogItem = {
  type: 'ITEM';
  id: string;
  item_data?: {
    name: string;
    description?: string;
    image_ids?: string[];
    variations?: SquareCatalogItemVariation[];
    category_id?: string;
  };
};

type SquareCatalogImage = {
  type: 'IMAGE';
  id: string;
  image_data?: { url: string };
};

type SquareCatalogObject = SquareCatalogItem | SquareCatalogImage | { type: string; id: string };

async function squareFetch<T>(path: string): Promise<T> {
  const res = await fetch(`${BASE_URL}${path}`, {
    headers: {
      Authorization: `Bearer ${ACCESS_TOKEN}`,
      'Square-Version': '2024-11-20',
      'Content-Type': 'application/json',
    },
  });

  if (!res.ok) {
    const body = await res.text();
    throw new Error(`Square API ${res.status}: ${body}`);
  }

  return res.json() as Promise<T>;
}

export async function fetchMenuItems(): Promise<MenuItem[]> {
  if (!ACCESS_TOKEN) throw new Error('EXPO_PUBLIC_SQUARE_ACCESS_TOKEN is not set');

  const data = await squareFetch<{ objects?: SquareCatalogObject[] }>(
    '/catalog/list?types=ITEM,IMAGE'
  );

  const objects = data.objects ?? [];
  const images = new Map<string, string>();

  for (const obj of objects) {
    if (obj.type === 'IMAGE') {
      const img = obj as SquareCatalogImage;
      if (img.image_data?.url) images.set(img.id, img.image_data.url);
    }
  }

  const items: MenuItem[] = [];

  for (const obj of objects) {
    if (obj.type !== 'ITEM') continue;
    const item = obj as SquareCatalogItem;
    const data = item.item_data;
    if (!data) continue;

    const firstVariation = data.variations?.[0]?.item_variation_data;
    const price = firstVariation?.price_money?.amount ?? 0;
    const imageUrl = data.image_ids?.[0] ? images.get(data.image_ids[0]) : undefined;

    items.push({
      id: item.id,
      name: data.name,
      description: data.description ?? '',
      price,
      imageUrl,
    });
  }

  return items;
}

export { LOCATION_ID };
