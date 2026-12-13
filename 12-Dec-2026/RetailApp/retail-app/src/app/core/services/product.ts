import { Injectable } from '@angular/core';
import { Product } from '../../models/product.model';

@Injectable({
  providedIn: 'root'
})
export class ProductService {

  
products: Product[] = [

  {
    id: 1,
    name: 'Samsung Galaxy S24 Ultra 5G',
    brand: 'Samsung',
    category: 'Mobiles',
    price: 89999,
    originalPrice: 129999,
    discount: 31,
    rating: 4.5,
    reviews: 2450,
    image: 'https://images.unsplash.com/photo-1610945265064-0e34e5519bbf?w=400',
    description: 'Premium Samsung smartphone',
    delivery: 'FREE delivery tomorrow',
    badge: 'Best Seller',
    inStock: true
  },

  {
    id: 2,
    name: 'Apple iPhone 16',
    brand: 'Apple',
    category: 'Mobiles',
    price: 69999,
    originalPrice: 79999,
    discount: 13,
    rating: 4.7,
    reviews: 1850,
    image: 'https://images.unsplash.com/photo-1592899677977-9c10ca588bbd?w=400',
    description: 'Apple smartphone',
    delivery: 'FREE delivery tomorrow',
    badge: 'Limited Deal',
    inStock: true
  },

  {
    id: 3,
    name: 'Sony WH-1000XM5 Headphones',
    brand: 'Sony',
    category: 'Electronics',
    price: 24999,
    originalPrice: 29999,
    discount: 17,
    rating: 4.6,
    reviews: 1200,
    image: 'https://images.unsplash.com/photo-1546435770-a3e426bf472b?w=400',
    description: 'Wireless noise cancelling headphones',
    delivery: 'FREE delivery tomorrow',
    badge: 'Top Rated',
    inStock: true
  },

  {
    id: 4,
    name: 'Dell Inspiron 15 Laptop',
    brand: 'Dell',
    category: 'Laptops',
    price: 55999,
    originalPrice: 64999,
    discount: 14,
    rating: 4.3,
    reviews: 850,
    image: 'https://m.media-amazon.com/images/I/51Zl9TAM8kL.jpg',
    description: 'Dell laptop for everyday use',
    delivery: 'FREE delivery in 2 days',
    badge: 'Popular',
    inStock: true
  },

  {
    id: 5,
    name: 'Apple Watch Series 10',
    brand: 'Apple',
    category: 'Electronics',
    price: 42999,
    originalPrice: 46999,
    discount: 9,
    rating: 4.5,
    reviews: 950,
    image: 'https://m.media-amazon.com/images/I/61szkHk7xfL._AC_UF1000,1000_QL80_.jpg',
    description: 'Smartwatch with fitness tracking',
    delivery: 'FREE delivery tomorrow',
    badge: 'New Arrival',
    inStock: true
  },

  {
    id: 6,
    name: 'HP Pavilion 15 Laptop',
    brand: 'HP',
    category: 'Laptops',
    price: 62999,
    originalPrice: 74999,
    discount: 16,
    rating: 4.4,
    reviews: 1450,
    image: 'https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=400',
    description: 'HP Pavilion laptop for work and study',
    delivery: 'FREE delivery tomorrow',
    badge: 'Best Seller',
    inStock: true
  },

  {
    id: 7,
    name: 'OnePlus 13 5G',
    brand: 'OnePlus',
    category: 'Mobiles',
    price: 69999,
    originalPrice: 74999,
    discount: 7,
    rating: 4.5,
    reviews: 980,
    image: 'https://images.unsplash.com/photo-1598327105666-5b89351aff97?w=400',
    description: 'OnePlus flagship smartphone',
    delivery: 'FREE delivery tomorrow',
    badge: 'New Arrival',
    inStock: true
  },

  {
    id: 8,
    name: 'Canon EOS 1500D Camera',
    brand: 'Canon',
    category: 'Electronics',
    price: 38999,
    originalPrice: 44999,
    discount: 13,
    rating: 4.3,
    reviews: 720,
    image: 'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=400',
    description: 'DSLR camera for photography',
    delivery: 'FREE delivery in 2 days',
    badge: 'Popular',
    inStock: true
  },

  {
    id: 9,
    name: 'boAt Rockerz 550 Headphones',
    brand: 'boAt',
    category: 'Electronics',
    price: 1999,
    originalPrice: 3999,
    discount: 50,
    rating: 4.1,
    reviews: 3200,
    image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400',
    description: 'Wireless over-ear headphones',
    delivery: 'FREE delivery tomorrow',
    badge: 'Limited Deal',
    inStock: true
  },

  {
    id: 10,
    name: 'Nike Air Max Shoes',
    brand: 'Nike',
    category: 'Fashion',
    price: 5999,
    originalPrice: 7999,
    discount: 25,
    rating: 4.4,
    reviews: 1800,
    image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400',
    description: 'Comfortable sports shoes',
    delivery: 'FREE delivery tomorrow',
    badge: 'Trending',
    inStock: true
  },

  {
    id: 11,
    name: 'Adidas Running Shoes',
    brand: 'Adidas',
    category: 'Fashion',
    price: 3499,
    originalPrice: 4999,
    discount: 30,
    rating: 4.2,
    reviews: 950,
    image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400',
    description: 'Lightweight running shoes',
    delivery: 'FREE delivery in 2 days',
    badge: 'Popular',
    inStock: true
  },

  {
    id: 12,
    name: 'Apple iPad 10th Generation',
    brand: 'Apple',
    category: 'Tablets',
    price: 34999,
    originalPrice: 39999,
    discount: 12,
    rating: 4.6,
    reviews: 2100,
    image: 'https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?w=400',
    description: 'Apple tablet for entertainment and productivity',
    delivery: 'FREE delivery tomorrow',
    badge: 'Best Seller',
    inStock: true
  },

  {
    id: 13,
    name: 'Samsung Galaxy Tab S9',
    brand: 'Samsung',
    category: 'Tablets',
    price: 45999,
    originalPrice: 52999,
    discount: 13,
    rating: 4.5,
    reviews: 1100,
    image: 'https://images.unsplash.com/photo-1561154464-82e9adf32764?w=400',
    description: 'Samsung Android tablet',
    delivery: 'FREE delivery in 2 days',
    badge: 'Top Rated',
    inStock: true
  },

  {
    id: 14,
    name: 'Sony Bluetooth Speaker',
    brand: 'Sony',
    category: 'Electronics',
    price: 4999,
    originalPrice: 6499,
    discount: 23,
    rating: 4.3,
    reviews: 870,
    image: 'https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=400',
    description: 'Portable wireless Bluetooth speaker',
    delivery: 'FREE delivery tomorrow',
    badge: 'Trending',
    inStock: true
  },

  {
    id: 15,
    name: 'Fastrack Analog Watch',
    brand: 'Fastrack',
    category: 'Fashion',
    price: 1799,
    originalPrice: 2499,
    discount: 28,
    rating: 4.2,
    reviews: 650,
    image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400',
    description: 'Stylish analog wrist watch',
    delivery: 'FREE delivery tomorrow',
    badge: 'Popular',
    inStock: true
  },
  {
  id: 16,
  name: 'Apple iPad Air',
  brand: 'Apple',
  category: 'Tablets',
  price: 54999,
  originalPrice: 64999,
  discount: 15,
  rating: 4.6,
  reviews: 950,
  image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRtgnGUsnU918r9cJn6SuZz3CyBh9ZmuhxQV_ZULFWiYQ&s',
  description: 'Apple iPad Air with powerful performance',
  delivery: 'FREE delivery in 2 days',
  badge: 'Best Seller',
  inStock: true
}

];


  getProducts(): Product[] {
    return this.products;
  }

  getProductById(id: number): Product | undefined {
    return this.products.find(product => product.id === id);
  }

  getProductsByCategory(category: string): Product[] {

    if (category === 'All') {
      return this.products;
    }

    return this.products.filter(
      product => product.category.toLowerCase() === category.toLowerCase()
    );
  }

  searchProducts(searchText: string): Product[] {

    const search = searchText.toLowerCase().trim();

    return this.products.filter(product =>
      product.name.toLowerCase().includes(search) ||
      product.brand.toLowerCase().includes(search) ||
      product.category.toLowerCase().includes(search)
    );
  }

}