import { Component } from '@angular/core';
import { AccountService } from '../account.service';
import { Account } from '../account';
import { Router } from '@angular/router';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-create-account',
  templateUrl: './create-account.component.html',
  styleUrls: ['./create-account.component.css']
})
export class CreateAccountComponent {


  account:Account = new Account();

  constructor(private accountService:AccountService , private router: Router){}

  onSubmit(){
    this.saveAccount();
    this.router.navigate(['/accounts']);
  }

  saveAccount() {

    this.accountService.createAccount(this.account).subscribe({

      next: () => {
        Swal.fire({
          title: 'Success!',
          text: 'Account Created Successfully!',
          icon: 'success',
          confirmButtonText: 'OK'
        }).then(() => {
          this.router.navigate(['/accounts']);
        });
      },

      error: () => {
        Swal.fire({
          title: 'Error',
          text: 'Something went wrong while creating account.',
          icon: 'error'
        });
      }

    });
  }
}
