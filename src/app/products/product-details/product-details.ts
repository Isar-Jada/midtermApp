import { Component, OnInit } from '@angular/core';
import { Product } from '../../models/product.interface';
import { CommonModule } from '@angular/common';
import { CurrencyPipe } from '@angular/common';
import { ProductServices } from '../services/product-services';
import { ActivatedRoute } from '@angular/router';
import { inject } from '@angular/core';

@Component({
  selector: 'app-product-details',
  imports: [CommonModule, CurrencyPipe],
  templateUrl: './product-details.html',
  styleUrl: './product-details.css',
})

export class ProductDetails {
  product: Product | undefined;

  // Inject dependencies
  private route = inject(ActivatedRoute);
  private productService = inject(ProductServices);

  ngOnInit() {
    // 1. Get the 'id' from the URL
    // Use paramMap to handle cases where the user clicks a different product while already on this page
    this.route.paramMap.subscribe((params: { get: (arg0: string) => any; }) => {
      const id = Number(params.get('id'));
      
      // 2. Fetch the product using your service
      this.product = this.productService.getProductById(id);
    });
  }
}
