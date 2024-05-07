import { CommonModule } from "@angular/common";
import { Component } from "@angular/core";
import { gallery } from "../../Shared/FackeData/gallery";
import { LightgalleryModule,  } from 'lightgallery/angular';
import { BeforeSlideDetail } from "lightgallery/lg-events";
import lgZoom from "lightgallery/plugins/zoom";
import { RouterModule } from "@angular/router";

@Component({
  selector: "app-gallery-start",
  standalone: true,
  imports: [CommonModule,LightgalleryModule, RouterModule],
  templateUrl: "./gallery-start.component.html",
  styleUrl: "./gallery-start.component.css",
})
export class GalleryStartComponent {
  gallery = gallery.slice(0, 5);

  settings = {
    counter: false,
    plugins: [lgZoom],
};
onBeforeSlide = (detail: BeforeSlideDetail): void => {
    const { index, prevIndex } = detail;
    console.log(index, prevIndex);
};

}
