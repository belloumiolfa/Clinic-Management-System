import { CommonModule } from "@angular/common";
import { Component } from "@angular/core";
import { gallery } from "../../Shared/FackeData/gallery";
import { LightgalleryModule,  } from 'lightgallery/angular';
import { BeforeSlideDetail } from "lightgallery/lg-events";
import lgZoom from "lightgallery/plugins/zoom";
import { RouterModule } from "@angular/router";


import lgThumbnail from 'lightgallery/plugins/thumbnail';
import lgvideo from 'lightgallery/plugins/video';
import lghash from 'lightgallery/plugins/hash';
import lgautoplay from 'lightgallery/plugins/autoplay';
import lgfullscreen from 'lightgallery/plugins/fullscreen';
import lgrotate from 'lightgallery/plugins/rotate';
import lgshare from 'lightgallery/plugins/share';
//dots
import lgpager from 'lightgallery/plugins/pager';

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
    plugins: [
      lgZoom,
      lgThumbnail,
      lgvideo,
      lgfullscreen,
      lghash,
      lgautoplay,
      lgrotate,
      lgshare,
      lgpager
    ],
    pager: true,
    mobileSettings: {
      thumbnail: false,
      controls: false,
      pager: false,
    },
  };
onBeforeSlide = (detail: BeforeSlideDetail): void => {
    const { index, prevIndex } = detail;
    console.log(index, prevIndex);
};

}
