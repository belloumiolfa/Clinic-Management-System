import { Component } from "@angular/core";
import { CommonModule } from "@angular/common";
import { RouterModule } from "@angular/router";
import { CarouselModule, OwlOptions } from "ngx-owl-carousel-o";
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
import { ActionStartComponent } from "../../Components/action-start/action-start.component";
import { BrandStartComponent } from "../../Components/brand-start/brand-start.component";
import { BlogStartComponent } from "../../Components/blog-start/blog-start.component";
import { CallToActionStartComponent } from "../../Components/call-to-action-start/call-to-action-start.component";
import { CategoriesStartComponent } from "../../Components/categories-start/categories-start.component";
import { GalleryStartComponent } from "../../Components/gallery-start/gallery-start.component";
import { MainSliderStartComponent } from "../../Components/main-slider-start/main-slider-start.component";
import { SoinsStartComponent } from "../../Components/soins-start/soins-start.component";
import { SpecialitiesStartComponent } from "../../Components/specialities-start/specialities-start.component";
import { TestimonialStartComponent } from "../../Components/testimonial-start/testimonial-start.component";
import { TipsStartComponent } from "../../Components/tips-start/tips-start.component";
import { WelcomStartComponent } from "../../Components/welcom-start/welcom-start.component";

@Component({
  selector: "app-home",
  standalone: true,
  imports: [
    CommonModule,
    RouterModule,
    CarouselModule,
    LightgalleryModule,
    ActionStartComponent,
    BrandStartComponent,
    BlogStartComponent,
    CallToActionStartComponent,
    CategoriesStartComponent,
    GalleryStartComponent,
    MainSliderStartComponent,
    SoinsStartComponent,
    SpecialitiesStartComponent,
    TestimonialStartComponent,
    TipsStartComponent,
    WelcomStartComponent,
  ],
  templateUrl: "./home.component.html",
  styleUrl: "./home.component.css",
})
export class HomeComponent {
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
  ngOnInit(): void {
    //Called after the constructor, initializing input properties, and the first call to ngOnChanges.
    //Add 'implements OnInit' to the class.
    window.scroll({ top: 0, behavior: "smooth" });
  }
  onBeforeSlide = (detail: BeforeSlideDetail): void => {
    const { index, prevIndex } = detail;
    console.log(index, prevIndex);
  };
}
