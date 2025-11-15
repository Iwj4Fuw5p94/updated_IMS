import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { LoginComponent } from './auth/login/login/login.component';
const routes: Routes = [
  { path: 'login', component: LoginComponent }, // 👈 Add this line
  { path: '', redirectTo: '/login', pathMatch: 'full' }, // Optional: default route
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
