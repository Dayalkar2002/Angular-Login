import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.css']
})
export class DashboardComponent implements OnInit {
  user: any = {
    firstName: 'Manish',
    lastName: 'Dayalkar',
    email: 'dayalkarmanish@example.com',
    phonePrefix: '91',
    phone: '9876543210'
  };

  editMode = false;
  passwordEditMode = false;
  message: string | null = null;
  passwordMessage: string | null = null;

  userForm!: FormGroup;
  passwordForm!: FormGroup;

  constructor(
    private fb: FormBuilder,
    private authService: AuthService,
    private router: Router
  ) {}

  ngOnInit(): void {
    const data = localStorage.getItem("user");
    if (data) {
      this.user = JSON.parse(data);  
    }
    this.userForm = this.fb.group({
      firstName: [this.user.firstName, Validators.required],
      lastName: [this.user.lastName, Validators.required],
      email: [this.user.email, [Validators.required, Validators.email]],
      phonePrefix: [this.user.phonePrefix, Validators.required],
      phone: [this.user.phone, Validators.required],
    });

    this.passwordForm = this.fb.group(
      {
        oldPassword: ['', Validators.required],
        newPassword: ['', [Validators.required, Validators.minLength(6)]],
        confirmPassword: ['', Validators.required],
      },
      { validators: this.passwordMatchValidator }
    );
  }

  // ---------------- Profile ----------------
  enableEdit() {
    this.editMode = true;
    this.message = null;
  }

  cancelEdit() {
    this.editMode = false;
    this.userForm.patchValue(this.user);
  }

  saveProfile() {
    if (this.userForm.valid) {
      this.user = this.userForm.value;
      this.message = 'Profile updated successfully!';
      this.editMode = false;

    }
  }

  enablePasswordEdit() {
    this.passwordEditMode = true;
    this.passwordMessage = null;
  }

  cancelPasswordEdit() {
    this.passwordEditMode = false;
    this.passwordForm.reset();
  }

  savePassword() {
    if (this.passwordForm.valid) {
      const { oldPassword, newPassword } = this.passwordForm.value;

      if (oldPassword === '123123') {
        this.passwordMessage = 'Password changed successfully!';
      } else {
        this.passwordMessage = 'Old password is incorrect!';
      }

      this.passwordEditMode = false;
      this.passwordForm.reset();
    }
  }

  // ---------------- Delete Account ----------------
  deleteAccount() {
    if (confirm('Are you sure you want to delete your account? This action cannot be undone.')) {
      alert('Account deleted!');
      this.router.navigate(['/login']);
    }
  }

  // ---------------- Logout ----------------
  logout() {
    this.authService.logout();
    this.router.navigate(['/login']);
  }

  // ---------------- Validators ----------------
  private passwordMatchValidator(form: FormGroup) {
    const newPass = form.get('newPassword')?.value;
    const confirmPass = form.get('confirmPassword')?.value;
    return newPass === confirmPass ? null : { mismatch: true };
  }
}
