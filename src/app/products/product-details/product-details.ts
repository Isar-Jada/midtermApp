import { Component } from '@angular/core';
import { Product } from '../../models/product.interface';
import { CommonModule } from '@angular/common';
import { CurrencyPipe } from '@angular/common';

@Component({
  selector: 'app-product-details',
  imports: [CommonModule, CurrencyPipe],
  templateUrl: './product-details.html',
  styleUrl: './product-details.css',
})

export class ProductDetails {
  selectedProduct: Product | null = null;
  showModal: boolean = false;

  viewProductDetails(e: Product) {
    this.selectedProduct = e;
    this.showModal = true;
  }
}
