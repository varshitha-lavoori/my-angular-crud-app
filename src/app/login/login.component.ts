import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, FormsModule], // ✅ REQUIRED
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css'],
})
export class LoginComponent {
  username = '';
  password = '';
  captcha = '';
  generatedCaptcha = '';

  constructor(private router: Router) {
    this.generateCaptcha();
  }

  generateCaptcha() {
    this.generatedCaptcha = Math.random().toString(36).substring(2, 7);
  }

  login() {
    if (this.captcha !== this.generatedCaptcha) {
      alert('Invalid captcha');
      this.generateCaptcha();
      return;
    }

    if (this.username === 'admin' && this.password === 'admin') {
      this.router.navigate(['/dashboard']);
    } else {
      alert('Invalid username or password');
    }
  }
}
