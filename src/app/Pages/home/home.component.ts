import { Component } from "@angular/core";
import { departments } from "../../Shared/FackeData/departments";
import { CommonModule } from "@angular/common";
import { soins } from "../../Shared/FackeData/soins";
import { RouterModule } from "@angular/router";
import { CarouselModule, OwlOptions } from "ngx-owl-carousel-o";
import { testimonials } from "../../Shared/FackeData/testimonials";
import { tips } from "../../Shared/FackeData/tips";
import { gallery } from "../../Shared/FackeData/gallery";
import { LightgalleryModule } from "lightgallery/angular";
import lgZoom from "lightgallery/plugins/zoom";
import lgThumbnail from "lightgallery/plugins/thumbnail";
import lgvideo from "lightgallery/plugins/video";
import lghash from "lightgallery/plugins/hash";
import lgautoplay from "lightgallery/plugins/autoplay";
import lgfullscreen from "lightgallery/plugins/fullscreen";
import lgrotate from "lightgallery/plugins/rotate";
import lgshare from "lightgallery/plugins/share";
//dots
import lgpager from "lightgallery/plugins/pager";
import { BeforeSlideDetail } from "lightgallery/lg-events";
import { postes } from "../../Shared/FackeData/blogPostes";

@Component({
  selector: "app-home",
  standalone: true,
  imports: [CommonModule, RouterModule, CarouselModule, LightgalleryModule],
  templateUrl: "./home.component.html",
  styleUrl: "./home.component.css",
})
export class HomeComponent {
  soins = soins;
  departments = departments;
  testimonials = testimonials;
  selectedTip = 3;
  tips = tips.slice(2);
  gallery = gallery.slice(0, 5);
  posts = postes.filter((post) => post.latest === true);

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
  
  settings = {
    captions: false,
    lastRow: "hide",
    rowHeight: 180,
    margins: 5,
    plugins: [
      lgZoom,
      lgThumbnail,
      lgvideo,
      lgfullscreen,
      lghash,
      lgautoplay,
      lgrotate,
      lgshare,
      lgpager,
    ],
    pager: false,
    mobileSettings: {
      thumbnail: false,
      controls: false,
      pager: false,
    },
  };
  /**
   *
   * @param detail
   */
  onBeforeSlide = (detail: BeforeSlideDetail): void => {
    const { index, prevIndex } = detail;
    console.log(index, prevIndex);
  };

  choiseTips(id: number) {
    this.selectedTip = id;
  }
}
