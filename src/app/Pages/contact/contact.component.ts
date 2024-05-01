import { Component } from '@angular/core';
import { contact } from '../../Shared/FackeData/contact';
import { compileNgModule } from '@angular/compiler';
import { CommonModule } from '@angular/common';
import { HeaderPageComponent } from '../../Shared/header-page/header-page.component';

@Component({
  selector: 'app-contact',
  standalone: true,
  imports: [CommonModule, HeaderPageComponent],
  templateUrl: './contact.component.html',
  styleUrl: './contact.component.css'
})
export class ContactComponent {
contact=contact
}
