import { CommonModule } from "@angular/common";
import { Component } from "@angular/core";
import { CarouselModule, OwlOptions } from "ngx-owl-carousel-o";
import { soins } from "../../Shared/FackeData/soins";

@Component({
  selector: "app-brand-start",
  standalone: true,
  imports: [CommonModule, CarouselModule],
  templateUrl: "./brand-start.component.html",
  styleUrl: "./brand-start.component.css",
})
export class BrandStartComponent {
  soins = soins;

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
}
