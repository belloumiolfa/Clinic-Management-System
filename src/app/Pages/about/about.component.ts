import { Component } from "@angular/core";
import { HeaderPageComponent } from "../../Shared/header-page/header-page.component";
import { CarouselModule, OwlOptions } from "ngx-owl-carousel-o";
import { soins } from "../../Shared/FackeData/soins";
import { RouterModule } from "@angular/router";
import { testimonials } from "../../Shared/FackeData/testimonials";
import { CommonModule } from "@angular/common";
import { doctors } from "../../Shared/FackeData/doctors";
import { AboutClinicComponent } from "../../Components/about-clinic/about-clinic.component";
import { CallActionABoutComponent } from "../../Components/call-action-about/call-action-about.component";
import { BrandAboutComponent } from "../../Components/brand-about/brand-about.component";
import { TeamAboutComponent } from "../../Components/team-about/team-about.component";
import { TestimonialStartComponent } from "../../Components/testimonial-start/testimonial-start.component";
import { ActionStartComponent } from "../../Components/action-start/action-start.component";

@Component({
  selector: "app-about",
  standalone: true,
  imports: [
    HeaderPageComponent,
    CarouselModule,
    RouterModule,
    CommonModule,
    AboutClinicComponent,
    CallActionABoutComponent,
    BrandAboutComponent,
    TeamAboutComponent,
    TestimonialStartComponent,
    ActionStartComponent,
  ],
  templateUrl: "./about.component.html",
  styleUrl: "./about.component.css",
})
export class AboutComponent {
  ngOnInit(): void {
    //Called after the constructor, initializing input properties, and the first call to ngOnChanges.
    //Add 'implements OnInit' to the class.
    window.scroll({ top: 0, behavior: "smooth" });
  }
}
