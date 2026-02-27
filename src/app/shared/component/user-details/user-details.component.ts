import { Component, OnInit } from '@angular/core';
import { Iusers } from '../../model/users';
import { UsersService } from '../../service/users.service';
import { ActivatedRoute, Router } from '@angular/router';
import { users } from '../../const/users';

@Component({
  selector: 'app-user-details',
  templateUrl: './user-details.component.html',
  styleUrls: ['./user-details.component.scss']
})
export class UserDetailsComponent implements OnInit {
userId!:string;
userObj!:Iusers
  constructor(
    private _userService:UsersService,
    private _routes:ActivatedRoute,
    private _router : Router
  ) { }

  ngOnInit(): void {
   this.getSingleUser();
  //  this.onDelete()
  }

  getSingleUser(){
    this.userId = this._routes.snapshot.params['userId']
    console.log(this.userId)
    if (this.userId){
      this._userService.fetchUserById(this.userId)
        .subscribe({
          next:data=>{
            this.userObj = data
            console.log(data)
          },
          error:err=>{
             console.log(err)
          }
        })
    }
      
  }

 onDelete(){
    this._userService.deletUser(this.userId)
      .subscribe({
        next:data=>{
          console.log(data)
          this._router.navigate(['users'])
        },
        error:err=>{
          console.log(err)
        }
      })
  }
}
