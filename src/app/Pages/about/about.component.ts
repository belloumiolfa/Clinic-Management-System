import { Component } from '@angular/core';
import { HeaderPageComponent } from '../../Shared/header-page/header-page.component';
import { CarouselModule, OwlOptions } from 'ngx-owl-carousel-o';
import { soins } from '../../Shared/FackeData/soins';
import { RouterModule } from '@angular/router';
import { testimonials } from '../../Shared/FackeData/testimonials';
import { CommonModule } from '@angular/common';
import { doctors } from '../../Shared/FackeData/doctors';

@Component({
  selector: 'app-about',
  standalone: true,
  imports: [HeaderPageComponent,CarouselModule,RouterModule, CommonModule],
  templateUrl: './about.component.html',
  styleUrl: './about.component.css'
})
export class AboutComponent {
  soins=soins
  testimonials = testimonials;
  team=doctors.filter(d=>d.speciality!=='Assistante Dentaire' && d.speciality!=='Assistante Stagiaire')
  
  testimonialsOptions: OwlOptions = {
    loop: true,
    autoplay: true,
    autoplayTimeout: 3000, // Adjust the timeout according to your needs (in milliseconds)
    mouseDrag: true,
    touchDrag: true,
    pullDrag: false,
    dots: false,
    navSpeed: 700,
    navText: ["", ""],
    responsive: {
      0: {
        items: 1,
      },
      400: {
        items: 1,
      },
      740: {
        items: 2,
      },
      940: {
        items: 2,
      },
    },
    nav: false,
  };

  brandOptions: OwlOptions = {
    loop: true,
    autoplay: true,
    autoplayTimeout: 3000, // Adjust the timeout according to your needs (in milliseconds)

    mouseDrag: true,
    touchDrag: true,
    pullDrag: false,
    dots: false,
    navSpeed: 700,
    navText: ["", ""],
    responsive: {
      0: {
        items: 2,
      },
      400: {
        items: 3,
      },
      740: {
        items: 4,
      },
      940: {
        items: 5,
      },
    },
    nav: false,
  };

  teamOptions: OwlOptions = {
    loop: true,    autoplay: true,
    autoplayTimeout: 3000, // Adjust the timeout according to your needs (in milliseconds)

    mouseDrag: true,
    touchDrag: true,
    pullDrag: true,
    dots: false,
    navSpeed: 700,
    navText: ['', ''],
    responsive: {
      0: {
        items: 1
      },
      400: {
        items: 2
      },
      740: {
        items: 3
      },
      940: {
        items: 3
      }
    },
    nav: true
  }
}
