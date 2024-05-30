import { Component } from "@angular/core";
import { contact } from "../../Shared/FackeData/contact";
import { compileNgModule } from "@angular/compiler";
import { CommonModule } from "@angular/common";
import { HeaderPageComponent } from "../../Shared/header-page/header-page.component";
import { FormGroup, FormsModule, ReactiveFormsModule ,

} from "@angular/forms";
import { FormBuilder, Validators } from "@angular/forms";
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
  contactForm!: any;
  constructor(private requests: RequestService, private formBuilder: FormBuilder) {
    this.contactForm=this.formBuilder.group({
      name: ["", Validators.required],
      email: ["", Validators.required, Validators.email],
      phone: ["", Validators.required],
      subject: ["", Validators.required],
      message: ["", Validators.required],
    })
  }



  ngOnInit(): void {
  
    window.scroll({ top: 0, behavior: "smooth" });
  }
  onSubmit(e: Event) {
 
  
if (this.contactForm.valid)
 {
  this.requests.sendContact(this.contactForm.value).then(
    (data) => {
      Swal.fire({
        title: "Message envoyer !",
        text: "Nous vous contacterons bientôt, pour fixer une heure.",
        icon: "success",
        confirmButtonColor: "#ffb703",
      });
      this.contactForm.reset();
    },
    (err) => {
      Swal.fire({
        icon: "error",
        title: "Oops...",
        text: "Quelque chose s'est mal passé !",
        confirmButtonColor: "#ffb703",
      });
    }
  );

 } else {
  Swal.fire({
    icon: "error",
    title: "Oops...",
    text: "Veuillez remplire tous les champs!",
    confirmButtonColor: "#ffb703",
  });
 }


  }


  



}
