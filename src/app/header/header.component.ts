import { Component } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-header',
  templateUrl: './header.component.html',
  styleUrls: ['./header.component.css']
})
export class HeaderComponent {


  constructor(private router:Router){}

  logout() {
  localStorage.removeItem("isLoggedIn");
  this.router.navigate(['/login']);
}

loggedIn() {
  return localStorage.getItem("isLoggedIn") === "true";
}

}
