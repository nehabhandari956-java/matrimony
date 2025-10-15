import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-home',
  standalone:true,
  
  imports:[CommonModule],
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.css'] // Make sure this file exists
})

export class HomeComponent {

}
