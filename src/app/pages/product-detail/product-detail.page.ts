import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonicModule } from '@ionic/angular';
import { ActivatedRoute, Router } from '@angular/router';
import { ApiService } from '../../core/services/api.service';
import { CartService } from '../../core/services/cart.service';
import { Product } from '../../models/product';
import { LoadingController, ToastController } from '@ionic/angular';

@Component({
  selector: 'app-product-detail',
  templateUrl: './product-detail.page.html',
  styleUrls: ['./product-detail.page.scss'],
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    IonicModule
  ]
})
export class ProductDetailPage implements OnInit {
  product: Product | null = null;
  quantity: number = 1;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private apiService: ApiService,
    private cartService: CartService,
    private loadingCtrl: LoadingController,
    private toastCtrl: ToastController
  ) {}

  ngOnInit() {
    const productId = this.route.snapshot.paramMap.get('id');
    if (productId) {
      this.loadProduct(+productId);
    }
  }

  async loadProduct(id: number) {
    const loading = await this.loadingCtrl.create({
      message: 'Cargando producto...'
    });
    await loading.present();

    try {
      const result = await this.apiService.getProductById(id).toPromise();
      this.product = result ?? null;
    } catch (error) {
      console.error('Error loading product', error);
      this.showToast('Error al cargar el producto');
    } finally {
      await loading.dismiss();
    }
  }

  addToCart() {
    if (this.product) {
      this.cartService.addItem(this.product, this.quantity);
      this.showToast('Producto agregado al carrito');
    }
  }

  async showToast(message: string) {
    const toast = await this.toastCtrl.create({
      message,
      duration: 3000,
      position: 'bottom'
    });
    await toast.present();
  }

  goBack() {
    this.router.navigate(['/home']);
  }
}