import { Component } from '@angular/core';
import { departments } from '../../Shared/FackeData/departments';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { HeaderPageComponent } from '../../Shared/header-page/header-page.component';

@Component({
  selector: 'app-specialities',
  standalone: true,
  imports: [CommonModule, RouterModule, HeaderPageComponent],
  templateUrl: './specialities.component.html',
  styleUrl: './specialities.component.css'
})
export class SpecialitiesComponent {
  departments = departments;

}
