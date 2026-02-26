import { Routes } from '@angular/router';
import { RegisterComponent } from './register/register.component';
import { BootcampComponent } from './bootcamp/bootcamp.component';

export const routes: Routes = [
  { path: 'register', component: RegisterComponent },
  { path: 'bootcamp', component: BootcampComponent },
  { path: '', redirectTo: '/register', pathMatch: 'full' }
];
