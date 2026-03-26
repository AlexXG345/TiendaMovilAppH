import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { IonicModule } from '@ionic/angular';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { LoadingController, ToastController } from '@ionic/angular';
import { AuthService } from '../../core/services/auth.service';
import { RegisterRequest } from '../../models/user';

@Component({
  selector: 'app-register',
  templateUrl: './register.page.html',
  styleUrls: ['./register.page.scss'],
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    ReactiveFormsModule,
    IonicModule
  ]
})
export class RegisterPage {
  registerForm: FormGroup;
  loading = false;

  constructor(
    private fb: FormBuilder,
    private authService: AuthService,
    private router: Router,
    private loadingCtrl: LoadingController,
    private toastCtrl: ToastController
  ) {
    this.registerForm = this.fb.group({
      name: ['', [Validators.required]],
      email: ['', [Validators.required, Validators.email]],
      password: ['', [Validators.required, Validators.minLength(6)]],
      phone: ['']
    });
  }

  async onRegister() {
  if (this.registerForm.invalid) {
    this.showToast('Por favor complete todos los campos correctamente');
    return;
  }

  const loading = await this.loadingCtrl.create({
    message: 'Registrando usuario...'
  });
  await loading.present();

  try {
    const data: RegisterRequest = this.registerForm.value;  
    await this.authService.register(data).toPromise();
    
    await loading.dismiss();
    this.showToast('Usuario registrado exitosamente!');
    this.router.navigate(['/home']);
  } catch (error: any) {
    await loading.dismiss();
    const message = error?.error?.message || error?.message || 'Error en el registro';
    this.showToast(message);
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

  goToLogin() {
    this.router.navigate(['/login']);
  }
}