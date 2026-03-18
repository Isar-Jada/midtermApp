import { Injectable } from '@angular/core';
import { suppliers } from '../models/suppliers.interface';

@Injectable({
  providedIn: 'root',
})
export class Supplier {
  private Suppliers: suppliers [] = [
    { id: 1, name: 'The House Saphir', category: 'Book', price: 20.99, stock: 10, status: 'In Stock', description: 'A book about a fraud witch trying to solve a murder mystery in a haunted house.', supplierName: 'Global Distribution Network', contactPerson: 'Mary Jane' },
    { id: 2, name: 'Six of Crows', category: 'Book', price: 20.99, stock: 5, status: 'Low Stock', description: 'A criminal novel about six teenagers try to do an impossible Heist.', supplierName: 'Prime Distribution Solutions', contactPerson: 'Jay' },
    { id: 3, name: 'Microwave', category: 'Kitchen', price: 100.00, stock: 12, status: 'In Stock', description: 'A high quality and long lasting microwave', supplierName: 'Global Goods Co', contactPerson: 'Elise' },
    { id: 4, name: 'Frying pan', category: 'Kitchen', price: 14.99, stock: 0, status: 'Out of Stock', description: 'A non-stick frying pan', supplierName: 'Elite Supply Co.',  contactPerson: 'Farman'},
    { id: 5, name: 'Running Shoes', category: 'Apparel', price: 120.00, stock: 25, status: 'In Stock', description: 'A Nike runnbning shoes', supplierName: 'Streamline Logistics Co.', contactPerson: 'Gray' },
    { id: 6, name: 'JBL Speaker', category: 'Electronics', price: 200.00, stock: 3, status: 'Low Stock', description: 'High quality speakers renowned for delivering bold, pro sounds with deep base.', supplierName: 'SupplySync Corp.', contactPerson: 'Kylie' },
    { id: 7, name: 'Ergonomic Mouse', category: 'Electronics', price: 100.25, stock: 18, status: 'In Stock', description: 'A computer periheral specifically designed to reduce muscle strain, wrist pressure, and discomfort by promoting a more natural hand, wrist, and forearm position.', supplierName: 'Infinite Inventory Inc.', contactPerson: 'Lewis' },
    { id: 8, name: 'Gaming Chair', category: 'Furniture', price: 199.99, stock: 0, status: 'Out of Stock', description: 'A cool Gaming chair', supplierName: 'Prime Distribution Solutions', contactPerson: 'Marriam' },
    { id: 9, name: 'Aqua Flask', category: 'Fitness', price: 12.99, stock: 100, status: 'In Stock', description: 'A popular brand of insulated, stainless-steel water bottles designed to keep beverages cold for up to 24 hours or hot for up to 12 hours.', supplierName: 'Elite Supply Co.', contactPerson: 'Noran' },
  ];

  getSupplier(): suppliers[] {
    return this.Suppliers;
  }

  getSupplierById(id: number): suppliers | undefined{
    return this.Suppliers.find(e => e.id === id);
  }

  updateSupplier(updated: suppliers): void{
    const idx = this.Suppliers.findIndex(e => e.id == updated.id);
    if(idx !== -1) this.Suppliers[idx] = { ...updated};
  }
}
