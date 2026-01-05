
export interface MenuItem {
  id: string;
  name: string;
  description: string;
  price: string;
  image: string;
  category: 'Grilled' | 'Fried' | 'Sweets' | 'Drinks';
  isBestSeller?: boolean;
}

export interface GalleryImage {
  id: string;
  url: string;
  alt: string;
}
