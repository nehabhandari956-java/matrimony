import { Component, ɵsetAllowDuplicateNgModuleIdsForTest } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Profile } from '../models/profile';
import { ProfileService } from '../services/profile.service';

@Component({
  selector: 'app-profile',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './profile.component.html',
  styleUrl: './profile.component.css'
})
export class ProfileComponent {
profile:Profile=new Profile()
constructor(private ps:ProfileService)
{

}
submitData() {
  this.ps.addemp(this.profile).subscribe({
    next: data => {
      if (data != null)
        alert("Profile added successfully");
    },
    error: err => {
      console.error("Error saving profile:", err);
      alert("Failed to save profile. Please try again.");
    }
  });
}
}