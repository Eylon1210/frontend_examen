import {Routes} from '@angular/router';

import {HomeComponent} from './componente/home-component/home-component';
import {LoginComponent} from './componente/login-component/login-component';
import {AuthGuard} from './guards/auth-guard';


export const routes: Routes = [
  {path: 'login', component: LoginComponent},
  {path: 'home', component: HomeComponent, canActivate: [AuthGuard]},
  {path: '', component: LoginComponent, pathMatch: 'full'},
  {path: '**', redirectTo: 'login'},
];
