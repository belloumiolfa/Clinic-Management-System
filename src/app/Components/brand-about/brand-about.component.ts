import { CommonModule } from "@angular/common";
import { Component } from "@angular/core";
import { CarouselModule, OwlOptions } from "ngx-owl-carousel-o";
import { soins } from "../../Shared/FackeData/soins";

@Component({
  selector: "app-brand-about",
  standalone: true,
  imports: [CarouselModule, CommonModule],
  templateUrl: "./brand-about.component.html",
  styleUrl: "./brand-about.component.css",
})
export class BrandAboutComponent {
  soins = soins;

  brandOptions: OwlOptions = {
    loop: true,
    autoplay: true,
    autoplayTimeout: 3000,
    autoplayHoverPause: true,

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
