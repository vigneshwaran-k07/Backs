import { Product, ProductCategory } from '../../types';
import { CATEGORIES } from '../../data/products';

/** Form state keeps numbers as strings (text inputs); converted on submit. */
export interface ProductFormValues {
  name: string;
  tamilName: string;
  tagline: string;
  category: string;
  price: string;
  originalPrice: string;
  weight: string;
  rating: string;
  reviewsCount: string;
  badge: string;
  description: string;
  ingredients: string[];
  shelfLife: string;
  image: string;
  bakingStyle: string;
  isCrispy: boolean;
  inStock: boolean;
}

export const BADGES: NonNullable<Product['badge']>[] = [
  'Best Seller', 'Nilgiri Special', 'Traditional', 'New Batch', 'Heritage Recipe',
];

export const CATEGORY_OPTIONS = CATEGORIES.filter((c) => c.id !== 'all').map((c) => ({ value: c.id, label: c.name }));
export const BADGE_OPTIONS = BADGES.map((b) => ({ value: b, label: b }));

export const emptyProductForm: ProductFormValues = {
  name: '', tamilName: '', tagline: '', category: '', price: '', originalPrice: '', weight: '',
  rating: '4.5', reviewsCount: '', badge: '', description: '', ingredients: [], shelfLife: '',
  image: '', bakingStyle: '', isCrispy: false, inStock: true,
};

export const productToForm = (p: Product): ProductFormValues => ({
  name: p.name, tamilName: p.tamilName ?? '', tagline: p.tagline, category: p.category,
  price: String(p.price), originalPrice: p.originalPrice ? String(p.originalPrice) : '',
  weight: p.weight, rating: String(p.rating), reviewsCount: String(p.reviewsCount),
  badge: p.badge ?? '', description: p.description, ingredients: p.ingredients, shelfLife: p.shelfLife,
  image: p.image, bakingStyle: p.bakingStyle, isCrispy: !!p.isCrispy, inStock: p.inStock,
});

export const formToProduct = (v: ProductFormValues, id: string): Product => ({
  id,
  name: v.name.trim(),
  tamilName: v.tamilName.trim() || undefined,
  tagline: v.tagline.trim(),
  category: v.category as ProductCategory,
  price: Number(v.price),
  originalPrice: v.originalPrice ? Number(v.originalPrice) : undefined,
  weight: v.weight.trim(),
  rating: Number(v.rating),
  reviewsCount: Number(v.reviewsCount || 0),
  badge: (v.badge || undefined) as Product['badge'],
  description: v.description.trim(),
  ingredients: v.ingredients,
  shelfLife: v.shelfLife.trim(),
  image: v.image.trim(),
  isCrispy: v.isCrispy,
  inStock: v.inStock,
  bakingStyle: v.bakingStyle.trim(),
});
