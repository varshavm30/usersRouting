import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { UsersDashboardComponent } from './shared/component/users-dashboard/users-dashboard.component';
import { UserFormComponent } from './shared/component/user-form/user-form.component';
import { UserDetailsComponent } from './shared/component/user-details/user-details.component';

const routes: Routes = [
  {
    path:'users',
    component:UsersDashboardComponent
  },
    {
    path:'',
    redirectTo:'users',
    pathMatch:'full'
  },
  {
   path:'users/addUser',
   component:UserFormComponent
  },
  {
    path:'users/:userId',
    component:UserDetailsComponent
  },
  {
    path:'users/:userId/edit',
    component:UserFormComponent
  }
  
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
