import { Component, OnInit } from '@angular/core';
import { UsersService } from '../../service/users.service';
import { Iusers } from '../../model/users';
import { getLocaleFirstDayOfWeek } from '@angular/common';

@Component({
  selector: 'app-users-dashboard',
  templateUrl: './users-dashboard.component.html',
  styleUrls: ['./users-dashboard.component.scss']
})
export class UsersDashboardComponent implements OnInit {
 usersArr:Iusers[] = []
  constructor(
    private _userService:UsersService
  ) { }

  ngOnInit(): void {
   this.getAllUsers()
  }

  getAllUsers(){
    this._userService.fetchAllUsers()
      .subscribe({
        next:data=>{
          this.usersArr = data
        },
        error:err=>{
          console.log(err)
        }
      })
  }


}
