import { Component } from '@angular/core';
import { HeaderPageComponent } from '../../Shared/header-page/header-page.component';
import { CategoriesStartComponent } from '../../Components/categories-start/categories-start.component';
import { departments } from '../../Shared/FackeData/departments';
import {
  FormGroup,
  FormControl,
  Validators,
  FormsModule,
  ReactiveFormsModule,
} from '@angular/forms';
import { CommonModule } from '@angular/common';
import Swal from 'sweetalert2';
import { RequestService } from '../../Shared/Services/request.service';

@Component({
  selector: 'app-appointment',
  standalone: true,
  imports: [
    HeaderPageComponent,
    CategoriesStartComponent,
    FormsModule,
    CommonModule,
    ReactiveFormsModule,
  ],
  templateUrl: './appointment.component.html',
  styleUrl: './appointment.component.css',
})
export class AppointmentComponent {
  departments = departments;
  genders = ['Masculin', 'Feminin', 'Enfant'];
  appoinmentForm!: FormGroup;

  selectedSex = new FormControl('');
  selectedService: string = '';
  constructor(private requests: RequestService) {}

  openSex = false;

  openSelectSexe() {
    this.openSex = !this.openSex;
  }

  selectSex(event: Event) {
    const target = event.target as HTMLSelectElement;

    if (target) {
      this.selectedSex.setValue(target.value);
    }

    this.openSex = false;
  }

  selectService(event: Event) {
    const target = event.target as HTMLSelectElement;
    if (target) {
      this.selectedService = target.value;
    }
  }

  TODAY_STR = (dateObj: any) => {
    let x = dateObj.getUTCFullYear();

    if (dateObj.getUTCMonth() < 10) {
      x = x + '-' + ('0' + (dateObj.getUTCMonth() + 1));
    } else {
      x = x + '-' + (dateObj.getUTCMonth() + 1);
    }
    if (dateObj.getUTCDate() < 10) {
      x = x + '-' + ('0' + dateObj.getUTCDate());
    } else {
      x = x + '-' + dateObj.getUTCDate();
    }
    return x;
  };

  ngOnInit(): void {
    //Called after the constructor, initializing input properties, and the first call to ngOnChanges.
    //Add 'implements OnInit' to the class.
    window.scroll({ top: 0, behavior: 'smooth' });
    this.appoinmentForm = new FormGroup({
      name: new FormControl('', [Validators.required]),
      phone: new FormControl('', [Validators.required]),
      email: new FormControl('', [Validators.required, Validators.email]),
      date: new FormControl(''),
    });
  }

  openService: boolean = false;
  openSelectService(open: boolean) {
    this.openService = !open;
  }

  data!: any;

  onSubmit(e: Event) {
    this.data = this.appoinmentForm.value;

    this.data.gender = this.selectedSex.value;
    this.data.service = this.selectedService;

    // converte string date to Date
    this.data.date = this.TODAY_STR(new Date(this.appoinmentForm.value.date));

    Swal.fire({
      title: 'Erreur !',
      text: "Il semble y avoir un problème. Merci de nous contacter à l'adresse suivante : contact@adeldental.be",
      icon: 'error',
      confirmButtonColor: '#ffb703',
    });
    /*
    this.requests.sendContact(this.data).then(
      (data) => {
        console.log(data);

        Swal.fire({
          title: "Demande envoyer !",
          text: "Nous vous contacterons bientôt, pour fixer une heure.",
          icon: "success",
          confirmButtonColor: '#ffb703',
          
        });
        this.appoinmentForm.reset();
      },
      (err) => {
        Swal.fire({
          icon: "error",
          title: "Oops...",
          text: "Quelque chose s'est mal passé !",
          confirmButtonColor: '#ffb703',
        });
      }
    );

    */
  }
}
