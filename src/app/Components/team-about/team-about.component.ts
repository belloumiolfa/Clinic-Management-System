import { Component } from "@angular/core";
import { CarouselModule, OwlOptions } from "ngx-owl-carousel-o";
import { doctors } from "../../Shared/FackeData/doctors";
import { CommonModule } from "@angular/common";

@Component({
  selector: "app-team-about",
  standalone: true,
  imports: [CarouselModule, CommonModule],
  templateUrl: "./team-about.component.html",
  styleUrl: "./team-about.component.css",
})
export class TeamAboutComponent {
  team = doctors.filter(
    (d) =>
      d.speciality !== "Assistante Dentaire" &&
      d.speciality !== "Assistante Stagiaire"
  );

  teamOptions: OwlOptions = {
    loop: true,
    autoplay: true,
    autoplayTimeout: 3000,
    autoplayHoverPause: true,
    mouseDrag: true,
    touchDrag: true,
    pullDrag: true,
    dots: true,
    navSpeed: 700,
    navText: ["", ""],
    responsive: {
      0: {
        items: 1,
      },
      400: {
        items: 2,
      },
      740: {
        items: 3,
      },
      940: {
        items: 3,
      },
    },
    nav: false,
  };
}
