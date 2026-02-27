import { Injectable } from '@angular/core';
import { Iusers } from '../model/users';
import { users } from '../const/users';
import { Observable, of } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class UsersService {
 usersArr:Iusers[] = users
  constructor() { }

  fetchAllUsers():Observable<Iusers[]>{
    return of(this.usersArr)
  }

  fetchUserById(id:string):Observable<Iusers>{
    let users = this.usersArr.find(user=>user.userId===id)!
    return of(users)
  }

  createUser(user:Iusers):Observable<Iusers>{
    let newUser:Iusers={...user,
      userId:Date.now().toString()}
    this.usersArr.push(newUser)
    return of(newUser)
  }

deletUser(id:string):Observable<any>{
  let getIndex = this.usersArr.findIndex(p=>p.userId ===id)
  let d = this.usersArr.splice(getIndex,1)
  return of(d)
}

  updateUsers(updateUser:Iusers):Observable<Iusers>{
       let getIndex = this.usersArr.findIndex(p=>p.userId === updateUser.userId)
       this.usersArr[getIndex]=updateUser
       return of(updateUser)
   }
}
