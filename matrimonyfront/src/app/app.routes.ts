import { Routes } from '@angular/router';
import { AdminloginComponent } from './adminlogin/adminlogin.component';
import { Component } from '@angular/core';
import { RegisterComponent } from './register/register.component';
import { UserloginComponent } from './userlogin/userlogin.component';
import { HomeComponent } from './home/home.component';

import { ProfileComponent } from './profile/profile.component';
import { ViewprofileComponent } from './viewprofile/viewprofile.component';


export const routes: Routes = [ 
    {path:'',component:HomeComponent},
    {path:'alogin',component:AdminloginComponent},
    {path:'register',component:RegisterComponent},
    {path:'ulogin',component:UserloginComponent},
    {path:'profile',component:ProfileComponent},
    {path:'viewprofile',component:ViewprofileComponent}
    
];
