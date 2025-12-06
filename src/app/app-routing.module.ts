import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { AccountsComponent } from './accounts/accounts.component';
import { HeaderComponent } from './header/header.component';
import { CreateAccountComponent } from './create-account/create-account.component';
import { DepositeComponent } from './deposite/deposite.component';
import { WithdrawComponent } from './withdraw/withdraw.component';
import { HomeComponent } from './home/home.component';
import { LoginComponent } from './login/login.component';
import { authGuard } from './auth.guard';

const routes: Routes = [
  {path:'accounts',component:AccountsComponent,canActivate: [authGuard]},
  {path:'navbar',component:HeaderComponent,canActivate: [authGuard]},
  {path:'create-account',component:CreateAccountComponent,canActivate: [authGuard]},
  {path:'deposite/:id',component:DepositeComponent,canActivate: [authGuard]},
  {path:'withdraw/:id',component:WithdrawComponent,canActivate: [authGuard]},
  {path:'',component:HomeComponent,canActivate: [authGuard]},
  {path:'login',component:LoginComponent}
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
