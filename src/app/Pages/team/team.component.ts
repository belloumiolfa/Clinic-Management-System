import { Component } from '@angular/core';
import { doctors } from '../../Shared/FackeData/doctors';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { HeaderPageComponent } from '../../Shared/header-page/header-page.component';

@Component({
  selector: 'app-team',
  standalone: true,
  imports: [CommonModule, RouterModule, HeaderPageComponent],
  templateUrl: './team.component.html',
  styleUrl: './team.component.css'
})
export class TeamComponent {
  team=doctors
  //.filter(d=>d.speciality!=='Assistante Dentaire' && d.speciality!=='Assistante Stagiaire')

}
