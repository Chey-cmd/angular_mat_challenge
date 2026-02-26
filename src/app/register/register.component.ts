import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormGroup, FormControl, Validators } from '@angular/forms';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSliderModule } from '@angular/material/slider';
import { MatButtonModule } from '@angular/material/button';
import { MatSelectModule } from '@angular/material/select';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatRadioModule } from '@angular/material/radio';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { MatSlideToggleModule } from '@angular/material/slide-toggle';
import { provideNativeDateAdapter } from '@angular/material/core';

@Component({
  selector: 'app-register',
  standalone: true,
  providers: [provideNativeDateAdapter()],
  imports: [
    CommonModule, ReactiveFormsModule, MatCardModule, MatFormFieldModule,
    MatInputModule, MatSliderModule, MatButtonModule, MatSelectModule,
    MatDatepickerModule, MatRadioModule, MatCheckboxModule, MatSlideToggleModule
  ],
  templateUrl: './register.component.html',
  styleUrl: './register.component.css'
})
export class RegisterComponent {
  maxDate = new Date(2006, 11, 31); // December 31, 2006

  registerForm = new FormGroup({
    name: new FormControl('', Validators.required),
    email: new FormControl('', [Validators.required, Validators.email]),
    password: new FormControl('', [
      Validators.required,
      Validators.pattern('^[a-zA-Z][a-zA-Z0-9]{7,}$') // Alpha-num, 8+ chars, starts with letter
    ]),
    gender: new FormControl('', Validators.required),
    birthDate: new FormControl('', Validators.required),
    address: new FormControl('', Validators.required),
    angularSkill: new FormControl(1),
    role: new FormControl('', Validators.required),
    newsletter: new FormControl(false),
    terms: new FormControl(false, Validators.requiredTrue)
  });

  registrations: any[] = [];

  onSubmit() {
    if (this.registerForm.valid) {
      this.registrations.push(this.registerForm.value);
      this.registerForm.reset({ angularSkill: 1, newsletter: false, terms: false });

      Object.keys(this.registerForm.controls).forEach(key => {
        this.registerForm.get(key)?.setErrors(null);
      });
    }
  }
}
