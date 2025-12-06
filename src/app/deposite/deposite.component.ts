import { Component } from '@angular/core';
import { Account } from '../account';
import { AccountService } from '../account.service';
import { ActivatedRoute, Router } from '@angular/router';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-deposite',
  templateUrl: './deposite.component.html',
  styleUrls: ['./deposite.component.css']
})
export class DepositeComponent {

  id:number=0;
  account:Account = new Account();

  constructor(private accountService:AccountService , private rout:ActivatedRoute ,private router:Router){}

  ngOnInit(){

    this.id = this.rout.snapshot.params['id'];
    this.accountService.getAccountById(this.id).subscribe(data=>{

      this.account=data;
    })
  }

  onSubmit() {

  this.accountService.deposite(this.id, this.account.amount).subscribe(data => {

    this.account = data;

    Swal.fire({
      title: 'Success!',
      text: 'Amount deposited successfully.',
      icon: 'success',
      confirmButtonText: 'OK'
    }).then(()=> {
      this.router.navigate(['/accounts']);
    });

  });
}


}
