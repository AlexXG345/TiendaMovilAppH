import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable, of } from 'rxjs';
import { environment } from '../../../environments/environment';
import { Product, Category } from '../../models/product';

@Injectable({
  providedIn: 'root'
})
export class ApiService {
  private apiUrl = environment.apiUrl;

  
  private mockProducts: Product[] = [
    {
      id: 1,
      name: 'Laptop HP Pavilion',
      description: 'Laptop HP Pavilion 15 pulgadas, Intel Core i5, 8GB RAM, 256GB SSD, Windows 11',
      price: 599.99,
      stock: 10,
      image: 'https://placehold.co/300x300?text=Laptop+HP',
      category: 'Electrónica',
      rating: 4.5
    },
    {
      id: 2,
      name: 'Mouse Inalámbrico Logitech',
      description: 'Mouse Logitech inalámbrico, batería duradera, diseño ergonómico, conexión USB',
      price: 29.99,
      stock: 50,
      image: 'https://placehold.co/300x300?text=Mouse',
      category: 'Accesorios',
      rating: 4.2
    },
    {
      id: 3,
      name: 'Teclado Mecánico RGB',
      description: 'Teclado mecánico gaming con iluminación RGB, switches azules, anti-ghosting',
      price: 79.99,
      stock: 25,
      image: 'https://placehold.co/300x300?text=Teclado',
      category: 'Accesorios',
      rating: 4.7
    },
    {
      id: 4,
      name: 'Monitor LED 24"',
      description: 'Monitor LED Full HD 1920x1080, 75Hz, 5ms, HDMI y VGA, ideal para oficina',
      price: 149.99,
      stock: 15,
      image: 'https://placehold.co/300x300?text=Monitor',
      category: 'Electrónica',
      rating: 4.3
    },
    {
      id: 5,
      name: 'Audífonos Bluetooth Sony',
      description: 'Audífonos inalámbricos con cancelación de ruido, batería 30 horas, micrófono',
      price: 89.99,
      stock: 30,
      image: 'https://placehold.co/300x300?text=Audifonos',
      category: 'Audio',
      rating: 4.6
    },
    {
      id: 6,
      name: 'Webcam HD 1080p',
      description: 'Cámara web Full HD 1080p con micrófono integrado, clip universal, USB plug',
      price: 49.99,
      stock: 20,
      image: 'https://placehold.co/300x300?text=Webcam',
      category: 'Accesorios',
      rating: 4.1
    },
    {
      id: 7,
      name: 'Smartphone Samsung Galaxy',
      description: 'Samsung Galaxy A54, 128GB, 6GB RAM, cámara 50MP, batería 5000mAh, 5G',
      price: 399.99,
      stock: 12,
      image: 'https://placehold.co/300x300?text=Smartphone',
      category: 'Electrónica',
      rating: 4.4
    },
    {
      id: 8,
      name: 'Tablet iPad 10.2"',
      description: 'Apple iPad 10.2 pulgadas, 64GB, WiFi, cámara 8MP, Touch ID, iPadOS',
      price: 329.99,
      stock: 8,
      image: 'https://placehold.co/300x300?text=Tablet',
      category: 'Electrónica',
      rating: 4.8
    },
    {
      id: 9,
      name: 'Parlante Bluetooth JBL',
      description: 'Parlante portátil JBL Flip 6, resistente al agua, 12 horas de batería, bass boost',
      price: 119.99,
      stock: 18,
      image: 'https://placehold.co/300x300?text=Parlante',
      category: 'Audio',
      rating: 4.5
    },
    {
      id: 10,
      name: 'Cargador Inalámbrico',
      description: 'Base de carga inalámbrica rápida 15W, compatible con Qi, LED indicador',
      price: 34.99,
      stock: 40,
      image: 'https://placehold.co/300x300?text=Cargador',
      category: 'Accesorios',
      rating: 4.0
    }
  ];

  
  private mockCategories: Category[] = [
    { id: 1, name: 'Electrónica', image: 'https://via.placeholder.com/100?text=Electronica' },
    { id: 2, name: 'Accesorios', image: 'https://via.placeholder.com/100?text=Accesorios' },
    { id: 3, name: 'Audio', image: 'https://via.placeholder.com/100?text=Audio' }
  ];

  constructor(private http: HttpClient) {}

  
  getProducts(page: number = 1, limit: number = 10): Observable<{ products: Product[], total: number }> {
    
    return new Observable<{ products: Product[], total: number }>(observer => {
      setTimeout(() => {
        const startIndex = (page - 1) * limit;
        const endIndex = startIndex + limit;
        const paginatedProducts = this.mockProducts.slice(startIndex, endIndex);
        
        observer.next({
          products: paginatedProducts,
          total: this.mockProducts.length
        });
        observer.complete();
      }, 500); 
    });
  }

 
  getProductById(id: number): Observable<Product> {
    return new Observable<Product>(observer => {
      setTimeout(() => {
        const product = this.mockProducts.find(p => p.id === id);
        
        if (product) {
          observer.next(product);
          observer.complete();
        } else {
          observer.error({ message: 'Producto no encontrado' });
        }
      }, 300);
    });
  }

  
  getProductsByCategory(categoryId: number, page: number = 1): Observable<{ products: Product[], total: number }> {
    return new Observable<{ products: Product[], total: number }>(observer => {
      setTimeout(() => {
        const category = this.mockCategories.find(c => c.id === categoryId);
        
        if (category) {
          const filteredProducts = this.mockProducts.filter(p => p.category === category.name);
          observer.next({
            products: filteredProducts,
            total: filteredProducts.length
          });
          observer.complete();
        } else {
          observer.next({ products: [], total: 0 });
          observer.complete();
        }
      }, 400);
    });
  }

  
  searchProducts(query: string): Observable<Product[]> {
    return new Observable<Product[]>(observer => {
      setTimeout(() => {
        const filteredProducts = this.mockProducts.filter(p => 
          p.name.toLowerCase().includes(query.toLowerCase()) ||
          p.description.toLowerCase().includes(query.toLowerCase()) ||
          p.category.toLowerCase().includes(query.toLowerCase())
        );
        
        observer.next(filteredProducts);
        observer.complete();
      }, 300);
    });
  }

  
  getCategories(): Observable<Category[]> {
    return new Observable<Category[]>(observer => {
      setTimeout(() => {
        observer.next(this.mockCategories);
        observer.complete();
      }, 200);
    });
  }

  
  createOrder(orderData: any): Observable<any> {
    return new Observable<any>(observer => {
      setTimeout(() => {
        
        const orderId = Math.floor(Math.random() * 10000) + 1;
        
        observer.next({
          success: true,
          orderId: orderId,
          message: 'Orden creada exitosamente',
          estimatedDelivery: '3-5 días hábiles',
          orderDetails: orderData
        });
        observer.complete();
      }, 1000); 
    });
  }

 
  getOrders(): Observable<any[]> {
    return new Observable<any[]>(observer => {
      setTimeout(() => {
       
        const mockOrders = [
          {
            id: 1,
            date: '2024-01-15',
            total: 629.98,
            status: 'Entregado',
            items: 2
          },
          {
            id: 2,
            date: '2024-01-20',
            total: 149.99,
            status: 'Enviado',
            items: 1
          }
        ];
        
        observer.next(mockOrders);
        observer.complete();
      }, 400);
    });
  }

  
  getOrderById(id: number): Observable<any> {
    return new Observable<any>(observer => {
      setTimeout(() => {
        const mockOrder = {
          id: id,
          date: '2024-01-15',
          total: 629.98,
          status: 'Entregado',
          items: [
            {
              productId: 1,
              name: 'Laptop HP Pavilion',
              quantity: 1,
              price: 599.99
            },
            {
              productId: 2,
              name: 'Mouse Inalámbrico Logitech',
              quantity: 1,
              price: 29.99
            }
          ],
          shippingAddress: {
            street: 'Calle Principal 123',
            city: 'Ciudad',
            zipCode: '12345',
            country: 'Colombia'
          }
        };
        
        observer.next(mockOrder);
        observer.complete();
      }, 300);
    });
  }
}