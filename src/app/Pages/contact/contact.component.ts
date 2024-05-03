import { Component } from "@angular/core";
import { contact } from "../../Shared/FackeData/contact";
import { compileNgModule } from "@angular/compiler";
import { CommonModule } from "@angular/common";
import { HeaderPageComponent } from "../../Shared/header-page/header-page.component";
import { FormGroup, FormsModule, ReactiveFormsModule } from "@angular/forms";
import { RequestService } from "../../Shared/Services/request.service";
import Swal from "sweetalert2";

@Component({
  selector: "app-contact",
  standalone: true,
  imports: [
    CommonModule,
    HeaderPageComponent,
    FormsModule,
    ReactiveFormsModule,
  ],
  templateUrl: "./contact.component.html",
  styleUrl: "./contact.component.css",
})
export class ContactComponent {
  contact = contact;
  contactForm!: FormGroup;
  constructor(private requests: RequestService) {}

  ngOnInit(): void {
    //Called after the constructor, initializing input properties, and the first call to ngOnChanges.
    //Add 'implements OnInit' to the class.
    window.scroll({ top: 0, behavior: "smooth" });
  }
  onSubmit(e: Event) {
    console.log(this.contactForm.value);
    this.requests.sendContact(this.contactForm.value).subscribe(
      (data) => {
        Swal.fire({
          title: "Message envoyer !",
          text: "Nous vous contacterons bientôt, pour fixer une heure.",
          icon: "success",
        });
        this.contactForm.reset();
      },
      (err) => {
        Swal.fire({
          icon: "error",
          title: "Oops...",
          text: "Quelque chose s'est mal passé !",
        });
      }
    );
  }
}
