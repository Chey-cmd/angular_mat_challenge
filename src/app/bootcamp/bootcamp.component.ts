import { Component, inject, ViewChild } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';
import { MatStepperModule, MatStepper } from '@angular/material/stepper';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatTooltipModule } from '@angular/material/tooltip';

@Component({
  selector: 'app-bootcamp',
  standalone: true,
  imports: [
    CommonModule, ReactiveFormsModule, MatStepperModule,
    MatFormFieldModule, MatInputModule, MatButtonModule,
    MatCardModule, MatTooltipModule
  ],
  templateUrl: './bootcamp.component.html',
  styleUrl: './bootcamp.component.css'
})
export class BootcampComponent {
  private _formBuilder = inject(FormBuilder);

  // Grab a reference to the stepper so we can reset it after submission
  @ViewChild('stepper') private stepper!: MatStepper;

  identityForm = this._formBuilder.group({
    callsign: ['', Validators.required],
  });

  techForm = this._formBuilder.group({
    distro: ['', Validators.required],
  });

  // Array to hold submitted applications
  applications: any[] = [];

  onSubmit() {
    if (this.identityForm.valid && this.techForm.valid) {
      // Combine the values from both forms
      const newApplication = {
        ...this.identityForm.value,
        ...this.techForm.value,
        timestamp: new Date()
      };

      this.applications.push(newApplication);

      // Reset the forms and push the stepper back to step 1
      this.stepper.reset();
      this.identityForm.reset();
      this.techForm.reset();
    }
  }
}
