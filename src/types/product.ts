export type BrandName =
  | 'Nike'
  | 'Adidas'
  | 'Puma'
  | 'New Balance'
  | 'Asics'
  | 'Comet'
  | 'The Souled Store'
  | 'Reebok'
  | 'Converse'
  | 'Vans';

export type SneakerCategory =
  | 'Performance'
  | 'Lifestyle'
  | 'Streetwear'
  | 'Motorsport'
  | 'Heritage'
  | 'Skate';

export type ColorFilter = 'Black' | 'Cobalt' | 'Off-White' | 'Titanium Grey';

export interface ColorwayOption {
  name: string;
  filterGroup: ColorFilter;
  hex: string;
  accentHex: string;
  soleHex: string;
  glbTint: string;
  glbSoleTint: string;
}

export interface SneakerProduct {
  id: string;
  slug: string;
  brand: BrandName;
  name: string;
  edition: string;
  priceInr: number;
  originalPriceInr?: number;
  category: SneakerCategory;
  description: string;
  materials: string[];
  weight: string;
  releaseYear: string;
  sizesUk: number[];
  colors: ColorwayOption[];
  stockStatus: 'IN STOCK' | 'LOW STOCK' | 'LIMITED DROP';
  stockCount: number;
  image: string;
  modelType: 'glb-hero' | 'studio-holo';
  isFeaturedHero?: boolean;
  glbBaseVariant?: 'midnight' | 'beach' | 'street';
  sku: string;
  specs: {
    label: string;
    value: string;
  }[];
}

export interface CartItem {
  productId: string;
  brand: BrandName;
  name: string;
  image: string;
  priceInr: number;
  sizeUk: number;
  colorName: string;
  colorHex: string;
  quantity: number;
  sku: string;
}

export interface ShowroomFilters {
  brand: BrandName | 'ALL';
  category: SneakerCategory | 'ALL';
  color: ColorFilter | 'ALL';
  sizeUk: number | 'ALL';
  maxPrice: number;
  search: string;
}
