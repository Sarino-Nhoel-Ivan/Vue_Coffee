import type { Product } from '../stores/cart'

export const products: Product[] = [
  {
    id: 'espresso',
    name: 'Espresso',
    description: 'Bold, rich shot with a golden crema.',
    price: 2.5,
    image: 'https://images.unsplash.com/photo-1511920170033-f8396924c348?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 'cappuccino',
    name: 'Cappuccino',
    description: 'Espresso with steamed milk and silky foam.',
    price: 3.75,
    image: 'https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 'latte',
    name: 'Caffè Latte',
    description: 'Smooth espresso with lots of steamed milk.',
    price: 4.25,
    image: 'https://images.unsplash.com/photo-1461023058943-07fcbe16d735?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 'mocha',
    name: 'Mocha',
    description: 'Chocolate + espresso + milk = cozy.',
    price: 4.75,
    image: 'https://images.unsplash.com/photo-1481391032119-d89fee407e44?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 'coldbrew',
    name: 'Cold Brew',
    description: 'Slow-steeped, smooth, naturally sweet.',
    price: 4.0,
    image: 'https://images.unsplash.com/photo-1523942839745-7848d2631c1b?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 'beans-house',
    name: 'House Beans (250g)',
    description: 'Chocolatey, nutty, medium roast.',
    price: 10.0,
    image: 'https://images.unsplash.com/photo-1459755486867-b55449bb39ff?auto=format&fit=crop&w=900&q=80',
  },
]

