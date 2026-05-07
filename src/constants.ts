import { MenuItem, Testimonial } from './types';

export const MENU_ITEMS: MenuItem[] = [
  {
    id: 'sd1',
    name: 'Masala Dosa',
    description: 'Crispy golden rice crêpe filled with heritage spiced potato mash.',
    price: '₹140',
    category: 'South Indian',
    image: 'https://images.unsplash.com/photo-1668236543090-52ee0101d914?auto=format&fit=crop&q=80&w=800',
    isSpecial: true,
    isPopular: true,
    isVeg: true
  },
  {
    id: 'sd2',
    name: 'Idli',
    description: 'Soft, fluffy steamed rice cakes made from fermented rice batter.',
    price: '₹80',
    category: 'South Indian',
    image: 'https://images.unsplash.com/photo-1589301273444-c9c731002891?auto=format&fit=crop&q=80&w=800',
    isVeg: true
  },
  {
    id: 'sd3',
    name: 'Medu Vada',
    description: 'Crispy, deep-fried savory doughnuts made from black gram batter.',
    price: '₹90',
    category: 'South Indian',
    image: 'https://images.unsplash.com/photo-1626132646529-540b6773ba91?auto=format&fit=crop&q=80&w=800',
    isVeg: true
  },
  {
    id: 'ni1',
    name: 'Paneer Butter Masala',
    description: 'Cottage cheese cubes in a rich, velvety tomato and cashew nut gravy.',
    price: '₹240',
    category: 'North Indian',
    image: 'https://images.unsplash.com/photo-1567188040759-fb8a883dc6d8?auto=format&fit=crop&q=80&w=800',
    isSpecial: true,
    isVeg: true
  },
  {
    id: 'ma1',
    name: 'Maharashtrian Thali',
    description: 'A grand feast featuring Puran Poli, artisanal Dals, Rice, and Sabzis.',
    price: '₹380',
    category: 'Maharashtrian',
    image: 'https://images.unsplash.com/photo-1626776876729-bab4369a5a5a?auto=format&fit=crop&q=80&w=800',
    isSpecial: true,
    isVeg: true
  },
  // IC CREAM
  { id: 'ic1', name: 'Vanilla', price: '₹80', category: 'Ice Cream', isVeg: true, image: 'https://images.unsplash.com/photo-1570197788417-0e82375c9371?auto=format&fit=crop&q=80&w=800' },
  { id: 'ic2', name: 'Butter Scotch', price: '₹80', category: 'Ice Cream', isVeg: true, image: 'https://images.unsplash.com/photo-1472555794301-77353b152fb7?auto=format&fit=crop&q=80&w=800' },
  { id: 'ic3', name: 'Chocolate', price: '₹80', category: 'Ice Cream', isVeg: true, image: 'https://images.unsplash.com/photo-1563805042-7684c019e1cb?auto=format&fit=crop&q=80&w=800' },
  { id: 'ic4', name: 'Mango', price: '₹80', category: 'Ice Cream', isVeg: true, image: 'https://images.unsplash.com/photo-1534008843788-9976323bc0e0?auto=format&fit=crop&q=80&w=800' },
  // HOT BEVERAGES
  { id: 'hb1', name: 'Hot Chocolate', price: '₹100', category: 'Hot Beverages', isVeg: true, image: 'https://images.unsplash.com/photo-1544787210-2211d7c309c7?auto=format&fit=crop&q=80&w=800' },
  { id: 'hb2', name: 'Tea', price: '₹25', category: 'Hot Beverages', isVeg: true, image: 'https://images.unsplash.com/photo-1544787210-2211d7c309c7?auto=format&fit=crop&q=80&w=800' },
  { id: 'hb3', name: 'Masala Tea', price: '₹30', category: 'Hot Beverages', isVeg: true, image: 'https://images.unsplash.com/photo-1594631252845-29fc4cc8cde9?auto=format&fit=crop&q=80&w=800' },
  { id: 'hb4', name: 'Coffee', price: '₹40', category: 'Hot Beverages', isVeg: true, image: 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&q=80&w=800' },
  // COLD BEVERAGES
  { id: 'cb1', name: 'Mint Mojato', price: '₹100', category: 'Cold Beverages', isVeg: true, image: 'https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?auto=format&fit=crop&q=80&w=800' },
  { id: 'cb2', name: 'Cold Coffee', price: '₹110', category: 'Cold Beverages', isPopular: true, isVeg: true, image: 'https://images.unsplash.com/photo-1517701550927-30cf4ba1dba5?auto=format&fit=crop&q=80&w=800' },
  // INDIAN RICE
  { id: 'cb14', name: 'Sting', price: '₹25', category: 'Cold Beverages', isVeg: true, image: 'https://images.unsplash.com/photo-1543253337-0238da647bfc?auto=format&fit=crop&q=80&w=800' },
  { id: 'cb15', name: 'RedBull', price: '₹120', category: 'Cold Beverages', isVeg: true, image: 'https://images.unsplash.com/photo-1543253337-0238da647bfc?auto=format&fit=crop&q=80&w=800' },
  // PAKODA
  { id: 'pk1', name: 'Cheese Pakoda', price: '₹180', category: 'Pakoda', isVeg: true, image: 'https://images.unsplash.com/photo-1601050638911-c3239a67442d?auto=format&fit=crop&q=80&w=800' },
  { id: 'pk2', name: 'Paneer Pakoda', price: '₹160', category: 'Pakoda', isPopular: true, isVeg: true, image: 'https://images.unsplash.com/photo-1601050638911-c3239a67442d?auto=format&fit=crop&q=80&w=800' },
  // SALADS
  { id: 'sl1', name: 'Green Salad', price: '₹80', category: 'Salads', isVeg: true, image: 'https://images.unsplash.com/photo-1540420773420-3366772f4999?auto=format&fit=crop&q=80&w=800' },
  // DAL
  { id: 'dl1', name: 'Dal Fry', price: '₹130', category: 'Dal', isVeg: true, image: 'https://images.unsplash.com/photo-1546833998-877b37c2e5c6?auto=format&fit=crop&q=80&w=800' },
  { id: 'dl2', name: 'Dal Tadka', price: '₹140', category: 'Dal', isVeg: true, image: 'https://images.unsplash.com/photo-1546833998-877b37c2e5c6?auto=format&fit=crop&q=80&w=800' },
  { id: 'dl3', name: 'Dal Palak', price: '₹160', category: 'Dal', isVeg: true, image: 'https://images.unsplash.com/photo-1546833998-877b37c2e5c6?auto=format&fit=crop&q=80&w=800' },
  // INDIAN RICE
  { id: 'ir1', name: 'Steam Rice', price: '₹95', category: 'Indian Rice', isVeg: true, image: 'https://images.unsplash.com/photo-1516684732162-798a0062be99?auto=format&fit=crop&q=80&w=800' },
  { id: 'ir2', name: 'Jeera Rice', price: '₹130', category: 'Indian Rice', isVeg: true, image: 'https://images.unsplash.com/photo-1590133323042-990529d3369a?auto=format&fit=crop&q=80&w=800' },
  { id: 'ir6', name: 'Veg Dum Biryani', price: '₹220', category: 'Indian Rice', isPopular: true, isVeg: true, image: 'https://images.unsplash.com/photo-1563379091339-03b21bc4a4f8?auto=format&fit=crop&q=80&w=800' },
  // CHINESE RICE
  { id: 'cr1', name: 'Veg Fried Rice', price: '₹170', category: 'Chinese Rice', isVeg: true, image: 'https://images.unsplash.com/photo-1603133872878-684f208fb84b?auto=format&fit=crop&q=80&w=800' },
  { id: 'cr2', name: 'Triple Rice', price: '₹200', category: 'Chinese Rice', isVeg: true, image: 'https://images.unsplash.com/photo-1512058564366-18510be2db19?auto=format&fit=crop&q=80&w=800' },
  { id: 'cr3', name: 'Schezwan Rice', price: '₹175', category: 'Chinese Rice', isVeg: true, image: 'https://images.unsplash.com/photo-1603133872878-684f208fb84b?auto=format&fit=crop&q=80&w=800' },
  { id: 'cr4', name: 'Manchao Rice', price: '₹190', category: 'Chinese Rice', isVeg: true, image: 'https://images.unsplash.com/photo-1534422298391-e4f8c172dddb?auto=format&fit=crop&q=80&w=800' },
  { id: 'cr5', name: 'Paneer Fried Rice', price: '₹190', category: 'Chinese Rice', isVeg: true, image: 'https://images.unsplash.com/photo-1603133872878-684f208fb84b?auto=format&fit=crop&q=80&w=800' },
  { id: 'cr6', name: 'Manchurian Rice', price: '₹220', category: 'Chinese Rice', isVeg: true, image: 'https://images.unsplash.com/photo-1512058564366-18510be2db19?auto=format&fit=crop&q=80&w=800' },
  // RAITA
  { id: 'rt1', name: 'Bondi Raita', price: '₹65', category: 'Raita', isVeg: true, image: 'https://images.unsplash.com/photo-1596797038530-2c39bb059a45?auto=format&fit=crop&q=80&w=800' },
  { id: 'rt2', name: 'Pineapple Raita', price: '₹85', category: 'Raita', isVeg: true, image: 'https://images.unsplash.com/photo-1596797038530-2c39bb059a45?auto=format&fit=crop&q=80&w=800' },
  { id: 'rt3', name: 'Curd Half', price: '₹30', category: 'Raita', isVeg: true },
  { id: 'rt4', name: 'Curd Full', price: '₹55', category: 'Raita', isVeg: true },
  // DESSERT
  { id: 'ds1', name: 'Gulab Jamun', price: '₹60', category: 'Dessert', isVeg: true, image: 'https://images.unsplash.com/photo-1589113103503-49ef83d7bc8b?auto=format&fit=crop&q=80&w=800' },
  { id: 'ds2', name: 'Gulab Jamun With Ice Cream', price: '₹100', category: 'Dessert', isVeg: true, image: 'https://images.unsplash.com/photo-1589113103503-49ef83d7bc8b?auto=format&fit=crop&q=80&w=800' },
  { id: 'ds3', name: 'Bilva SPL Rabri', price: '₹100', category: 'Dessert', isVeg: true, image: 'https://images.unsplash.com/photo-1589113032431-7290090be053?auto=format&fit=crop&q=80&w=800' }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: '1',
    name: 'Aniket Kulkarni',
    comment: 'The quality of food and the atmosphere are truly out of this world. Best thali in town!',
    rating: 5
  },
  {
    id: '2',
    name: 'Priya Sharma',
    comment: 'Exceptional service and extremely hygienic. The Paneer Butter Masala was heavenly.',
    rating: 5
  },
  {
    id: '3',
    name: 'Raj Patil',
    comment: 'A true family restaurant with a luxury feel. Perfect for special occasions.',
    rating: 4
  }
];
