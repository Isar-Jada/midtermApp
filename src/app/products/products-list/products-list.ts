import { Component, OnInit } from '@angular/core';
import { ProductServices } from '../services/product-services';
import { Product } from '../../models/product.interface';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { RouterOutlet, ActivatedRoute } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-products-list',
  standalone: true,
  imports: [CommonModule, RouterOutlet, FormsModule, RouterLink],
  templateUrl: './products-list.html',
  styleUrl: './products-list.css',
})

export class ProductsList implements OnInit{
  products: Product [] = [];
  returnUrl: string | null = null;
  searchPlaceHolder: string = 'Search by name, category, or status.'
  selectedId: number | string | null = null;

  constructor(
    private productService: ProductServices,
    private route: ActivatedRoute,
    private router: Router
  ){}

  ngOnInit(): void {
    this.products = this.productService.getProducts();
  }

  getProduct(e:Product): void{
    this.selectedId = e.id;
    this.router.navigate(['/product-list', e.id, 'product-details'])
  }

}