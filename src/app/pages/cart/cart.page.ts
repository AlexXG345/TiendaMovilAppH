import { Component, OnInit } from '@angular/core';
import { CommonModule, DecimalPipe } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonicModule } from '@ionic/angular';
import { Router } from '@angular/router';
import { AlertController, LoadingController, ToastController } from '@ionic/angular';
import { CartService } from '../../core/services/cart.service';
import { ApiService } from '../../core/services/api.service';
import { Cart, CartItem } from '../../models/cart-item';

@Component({
  selector: 'app-cart',
  templateUrl: './cart.page.html',
  styleUrls: ['./cart.page.scss'],
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    DecimalPipe
  ]
})
export class CartPage implements OnInit {
  cart: Cart = { items: [], total: 0, itemCount: 0 };

  constructor(
    private cartService: CartService,
    private apiService: ApiService,
    private router: Router,
    private loadingCtrl: LoadingController,
    private toastCtrl: ToastController,
    private alertCtrl: AlertController
  ) {}

  ngOnInit() {
    this.cartService.cart$.subscribe(cart => {
      this.cart = cart;
    });
  }

  updateQuantity(item: CartItem, quantity: number) {
    if (quantity > 0 && quantity <= item.product.stock) {
      this.cartService.updateQuantity(item.product.id, quantity);
    }
  }

  removeItem(item: CartItem) {
    this.cartService.removeItem(item.product.id);
  }

  async checkout() {
    if (this.cart.items.length === 0) {
      this.showToast('El carrito está vacío');
      return;
    }

    const alert = await this.alertCtrl.create({
      header: 'Confirmar Compra',
      message: `Total a pagar: $${this.cart.total.toFixed(2)}`,
      buttons: [
        {
          text: 'Cancelar',
          role: 'cancel'
        },
        {
          text: 'Confirmar',
          handler: () => {
            this.processOrder();
          }
        }
      ]
    });
    await alert.present();
  }

  async processOrder() {
    const loading = await this.loadingCtrl.create({
      message: 'Procesando orden...'
    });
    await loading.present();

    try {
      const orderData = {
        items: this.cart.items.map(item => ({
          productId: item.product.id,
          quantity: item.quantity,
          price: item.product.price
        })),
        total: this.cart.total
      };

      await this.apiService.createOrder(orderData).toPromise();
      this.cartService.clearCart();
      
      await loading.dismiss();
      this.showToast('¡Orden creada exitosamente!');
      this.router.navigate(['/home']);
    } catch (error) {
      await loading.dismiss();
      this.showToast('Error al procesar la orden');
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

  continueShopping() {
    this.router.navigate(['/home']);
  }
}