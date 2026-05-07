export interface MenuItem {
  id: string;
  name: string;
  description?: string;
  price: string;
  category: string;
  image?: string;
  isSpecial?: boolean;
  isPopular?: boolean;
  isVeg?: boolean;
}

export interface Testimonial {
  id: string;
  name: string;
  comment: string;
  rating: number;
}
