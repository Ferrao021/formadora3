import { Component, OnInit } from '@angular/core';
import { ProductsService } from '../services/products';
import { CommonModule } from '@angular/common';
import { IonicModule } from '@ionic/angular';

@Component({
  selector: 'app-tab2',
  templateUrl: 'tab2.page.html',
  styleUrls: ['tab2.page.scss'],
  standalone: true,
  imports: [IonicModule, CommonModule]
})
export class Tab2Page implements OnInit {

  products: any[] = [];
  index = 0;

  constructor(private productService: ProductsService) {}

  ngOnInit() {
    this.productService.getProducts().subscribe(data => {
      this.products = data;
    });
  }

  nextProduct() {
    if (this.index < this.products.length - 1) {
      this.index++;
    }
  }

  prevProduct() {
    if (this.index > 0) {
      this.index--;
    }
  }
}