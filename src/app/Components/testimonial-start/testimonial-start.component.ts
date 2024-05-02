import { Component } from "@angular/core";
import { CarouselModule, OwlOptions } from "ngx-owl-carousel-o";
import { testimonials } from "../../Shared/FackeData/testimonials";
import { CommonModule } from "@angular/common";

@Component({
  selector: "app-testimonial-start",
  standalone: true,
  imports: [CarouselModule, CommonModule],
  templateUrl: "./testimonial-start.component.html",
  styleUrl: "./testimonial-start.component.css",
})
export class TestimonialStartComponent {
  testimonials = testimonials;
  testimonialsOptions: OwlOptions = {
    loop: true,
    autoplay: true,
    autoplayTimeout: 3000,
    autoplayHoverPause: true,

    mouseDrag: true,
    touchDrag: true,
    pullDrag: false,
    dots: true,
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
}
