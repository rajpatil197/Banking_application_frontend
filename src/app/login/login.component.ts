import { Component } from '@angular/core';
import { Router } from '@angular/router';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css']
})
export class LoginComponent {

  username: string = "";
  password: string = "";

  constructor(private router: Router) {}

  ngOnInit() {
  if(localStorage.getItem("isLoggedIn") === "true") {
    this.router.navigate(['/']);
  }
}

  onLogin() {

    if(this.username === "BOI416211" && this.password === "tarale") {

      localStorage.setItem("isLoggedIn", "true");

      Swal.fire({
        icon: "success",
        title: "Login Successful",
        timer: 1500,
        showConfirmButton: false
      }).then(() => {
        this.router.navigate(['/']);
      });

    } else {
      Swal.fire({
        icon: "error",
        title: "Invalid Credentials",
        text: "Please try again!"
      });
    }
  }
}
