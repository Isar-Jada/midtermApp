import { Injectable } from '@angular/core';
import { Product } from '../../models/product.interface';

@Injectable({
  providedIn: 'root',
})

export class ProductServices {

  private products: Product [] = [
    { id: 1, name: 'The House Saphir', category: 'Book', price: 20.99, stock: 10, status: 'In Stock', description: 'A book about a fraud witch trying to solve a murder mystery in a haunted house.' },
    { id: 2, name: 'Six of Crows', category: 'Book', price: 20.99, stock: 5, status: 'Low Stock', description: 'A criminal novel about six teenagers try to do an impossible Heist.' },
    { id: 3, name: 'Microwave', category: 'Kitchen', price: 100.00, stock: 12, status: 'In Stock', description: 'A high quality and long lasting microwave' },
    { id: 4, name: 'Frying pan', category: 'Kitchen', price: 14.99, stock: 0, status: 'Out of Stock', description: 'A non-stick frying pan' },
    { id: 5, name: 'Running Shoes', category: 'Apparel', price: 120.00, stock: 25, status: 'In Stock', description: 'A Nike runnbning shoes' },
    { id: 6, name: 'JBL Speaker', category: 'Electronics', price: 200.00, stock: 3, status: 'Low Stock', description: 'High quality speakers renowned for delivering bold, pro sounds with deep base.' },
    { id: 7, name: 'Ergonomic Mouse', category: 'Electronics', price: 100.25, stock: 18, status: 'In Stock', description: 'A computer periheral specifically designed to reduce muscle strain, wrist pressure, and discomfort by promoting a more natural hand, wrist, and forearm position.' },
    { id: 8, name: 'Gaming Chair', category: 'Furniture', price: 199.99, stock: 0, status: 'Out of Stock', description: 'A cool Gaming chair' },
    { id: 9, name: 'Aqua Flask', category: 'Fitness', price: 12.99, stock: 100, status: 'In Stock', description: 'A popular brand of insulated, stainless-steel water bottles designed to keep beverages cold for up to 24 hours or hot for up to 12 hours.' },
  ];

  getProducts(): Product[] {
    return this.products;
  }

  getProductById(id: number): Product | undefined{
    return this.products.find(e => e.id === id);
  }

  updateProduct(updated: Product): void{
    const idx = this.products.findIndex(e => e.id == updated.id);
    if(idx !== -1) this.products[idx] = { ...updated};
  }

  isAuthenticated(): boolean {
    return !! sessionStorage.getItem("auth_token");
  }

  login(): void { sessionStorage.setItem('auth_token', 'demo-token');}
  logout(): void { sessionStorage.removeItem('auth_token');}

}