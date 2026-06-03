import { Component, OnInit } from '@angular/core';
import { ProductsService } from '../services/products';
import { CommonModule } from '@angular/common';
import { IonicModule } from '@ionic/angular';

@Component({
  selector: 'app-tab3',
  templateUrl: 'tab3.page.html',
  styleUrls: ['tab3.page.scss'],
  standalone: true,
  imports: [IonicModule, CommonModule]
})
export class Tab3Page implements OnInit {

  products: any[] = [];
  showProducts = false;

  constructor(private productService: ProductsService) {}

  ngOnInit() {
    this.productService.getProducts().subscribe((data: any[]) => {
      this.products = data;
    });
  }

  toggleProducts() {
    this.showProducts = !this.showProducts;
  }
}
