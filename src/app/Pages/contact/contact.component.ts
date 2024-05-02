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
ngOnInit(): void {
  //Called after the constructor, initializing input properties, and the first call to ngOnChanges.
  //Add 'implements OnInit' to the class.
  window.scroll({ top: 0, behavior: "smooth" });

}
}
