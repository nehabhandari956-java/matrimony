import { Component, OnInit } from '@angular/core';
import { Profile } from '../models/profile';
import { ProfileService } from '../services/profile.service';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-viewprofile',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './viewprofile.component.html',
  styleUrl: './viewprofile.component.css'
})
export class ViewprofileComponent  implements OnInit{
  rarr:Profile[]=[]
constructor (private rs:ProfileService)
{

}
  ngOnInit(): void {
    this.rs.getallemps().subscribe(data=>{
      if(data.length>0)
        this.rarr=data

    })
    
  }

}
