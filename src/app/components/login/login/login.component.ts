import { Component,OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from '../../services/auth.service';  
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule,FormsModule],
  templateUrl: './login.component.html',
  styleUrl: './login.component.css'
})
export class LoginComponent implements OnInit {
  email: string = '';
  password: string = '';
  errorMessage: string = '';
  showPassword: boolean = false;
  loginSuccess: boolean=false;
  isLoading = false;
  showPopup = false;
  constructor(private authService: AuthService, private router: Router) {}

  ngOnInit(): void {
    if (this.authService.isLoggedIn()) {
      this.router.navigate(['/dashboard']);
    }
  }
  togglePassword() {
    this.showPassword = !this.showPassword;
  }
  onLogin() {
    if (!this.email || !this.password) {
      this.errorMessage = 'Email and Password are required';
      return;
    }

    if (!/\S+@\S+\.\S+/.test(this.email)) {
      this.errorMessage = 'Invalid email format';
      return;
    }

    const payload = {
      email: this.email,
      phone: '',
      phoneCode: '965',
      password: this.password,
      deviceToken: '',
      deviceType: '',
      deviceModel: '',
      appVersion: '',
      osVersion: ''
    };
    this.isLoading = true; // show loader
    this.authService.login(payload).subscribe({
      next: (res: any) => {
      this.isLoading = false;

      if (res.status === 0) {
        this.errorMessage = 'Wrong credentials. Please try again.';
      } else {
        this.errorMessage='';
        this.authService.saveUser(res.data); 
        this.loginSuccess = true;
        setTimeout(() => {
          this.router.navigate(['/dashboard']);
        }, 2000);
      }
    },
    error: (err) => {
      this.isLoading = false;
      this.errorMessage = err.error?.message || 'Login failed. Try again.';
    }
  });
  }
}
