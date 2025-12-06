import { Component } from '@angular/core';
import { AccountService } from '../account.service';
import { Account } from '../account';
import { Router } from '@angular/router';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-accounts',
  templateUrl: './accounts.component.html',
  styleUrls: ['./accounts.component.css']
})
export class AccountsComponent {

  constructor(private accountService:AccountService , private router:Router ){}

  ngOnInit(){
    this.getAccounts();
  }

  accounts:Account[]=[];

  getAccounts(){
    this.accountService.getAllAccounts().subscribe(data=>{

      this.accounts = data;
      console.log(this.accounts);
      
    })
  }

  deposite(id:number){

    this.router.navigate(['/deposite',id])

  }
  withdraw(id:number){

     this.router.navigate(['/withdraw',id])
  }

  deleteAccount(id: number) {

  Swal.fire({
    title: 'Are you sure?',
    text: "This account will be permanently deleted!",
    icon: 'warning',
    showCancelButton: true,
    confirmButtonColor: '#d33',
    cancelButtonColor: '#3085d6',
    confirmButtonText: 'Yes, delete it!'
  }).then((result) => {

    if (result.isConfirmed) {
      this.accountService.deleteAccount(id).subscribe(() => {

        Swal.fire(
          'Deleted!',
          'Account has been deleted.',
          'success'
        );

        this.getAccounts(); 
      });
    }
  });
}

}
