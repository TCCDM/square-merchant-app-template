export type MenuItem = {
  id: string;
  name: string;
  description: string;
  price: number;        // in cents
  imageUrl?: string;
  category?: string;
};

export type MenuCategory = {
  id: string;
  name: string;
  items: MenuItem[];
};
