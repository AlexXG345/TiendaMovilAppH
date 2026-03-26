import { Component, OnInit } from '@angular/core';
import { CommonModule, DecimalPipe, SlicePipe } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonicModule } from '@ionic/angular';
import { Router } from '@angular/router';
import { AuthService } from '../../core/services/auth.service';
import { ApiService } from '../../core/services/api.service';
import { CartService } from '../../core/services/cart.service';
import { Product, Category } from '../../models/product';
import { LoadingController } from '@ionic/angular';

@Component({
  selector: 'app-home',
  templateUrl: './home.page.html',
  styleUrls: ['./home.page.scss'],
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    DecimalPipe,
    SlicePipe
  ]
})
export class HomePage implements OnInit {
  products: Product[] = [];
  categories: Category[] = [];
  selectedCategory: number | null = null;
  searchTerm: string = '';
  loading = false;

  constructor(
    private authService: AuthService,
    private apiService: ApiService,
    private cartService: CartService,
    private router: Router,
    private loadingCtrl: LoadingController
  ) {}

  ngOnInit() {
    this.loadData();
  }

  async loadData() {
    const loading = await this.loadingCtrl.create({
      message: 'Cargando...'
    });
    await loading.present();

    try {
      const [productsData, categoriesData] = await Promise.all([
        this.apiService.getProducts().toPromise(),
        this.apiService.getCategories().toPromise()
      ]);

      this.products = productsData?.products || [];
      this.categories = categoriesData || [];
    } catch (error) {
      console.error('Error loading data', error);
    } finally {
      await loading.dismiss();
    }
  }

  addToCart(product: Product) {
    this.cartService.addItem(product, 1);
  }

  viewProduct(product: Product) {
    this.router.navigate(['/product-detail', product.id]);
  }

  viewCart() {
    this.router.navigate(['/cart']);
  }

  logout() {
    this.authService.logout();
    this.router.navigate(['/login']);
  }

  onCategorySelect(categoryId: number) {
    if (this.selectedCategory === categoryId) {
      this.selectedCategory = null;
      this.loadData();
    } else {
      this.selectedCategory = categoryId;
      this.apiService.getProductsByCategory(categoryId).subscribe(data => {
        this.products = data.products;
      });
    }
  }

  onSearchInput(event: any) {
    const query = event.target.value;
    if (query.length >= 3) {
      this.apiService.searchProducts(query).subscribe(products => {
        this.products = products;
      });
    } else if (query.length === 0) {
      this.loadData();
    }
  }

  getCartCount() {
    return this.cartService.getItemCount();
  }
}