
export enum MenuTemplate {
  MODERN_EARTH = 'Modern Earth',
  SLEEK_DARK = 'Sleek Dark',
  TRADITIONAL_BISTRO = 'Traditional Bistro',
  MINIMALIST = 'Minimalist'
}

export interface MenuItem {
  id: string;
  name: string;
  description: string;
  price: string;
  imageUrl?: string;
  category: string;
}

export interface BusinessInfo {
  name: string;
  tagline: string;
  phone: string;
  address: string;
  logoUrl?: string;
  website: string;
}

export interface MenuState {
  business: BusinessInfo;
  items: MenuItem[];
  template: MenuTemplate;
  accentColor: string;
}
