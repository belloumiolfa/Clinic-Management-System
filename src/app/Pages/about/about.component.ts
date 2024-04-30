import { Component } from '@angular/core';
import { HeaderPageComponent } from '../../Shared/header-page/header-page.component';

@Component({
  selector: 'app-about',
  standalone: true,
  imports: [HeaderPageComponent],
  templateUrl: './about.component.html',
  styleUrl: './about.component.css'
})
export class AboutComponent {

}
