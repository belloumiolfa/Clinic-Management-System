import { Component } from '@angular/core';
import { HeaderPageComponent } from '../../Shared/header-page/header-page.component';
import { CommonModule } from '@angular/common';
// light gallery plugins
import lgZoom from 'lightgallery/plugins/zoom';
import lgThumbnail from 'lightgallery/plugins/thumbnail';
import lgvideo from 'lightgallery/plugins/video';
import lghash from 'lightgallery/plugins/hash';
import lgautoplay from 'lightgallery/plugins/autoplay';
import lgfullscreen from 'lightgallery/plugins/fullscreen';
import lgrotate from 'lightgallery/plugins/rotate';
import lgshare from 'lightgallery/plugins/share';
//dots
import lgpager from 'lightgallery/plugins/pager';
import { Router, RouterModule } from '@angular/router';
import { BeforeSlideDetail } from 'lightgallery/lg-events';
import { gallery } from '../../Shared/FackeData/gallery';
import { NgxMasonryModule } from 'ngx-masonry';
import { LightgalleryModule } from 'lightgallery/angular';

@Component({
  selector: 'app-gallery',
  standalone: true,
  imports: [HeaderPageComponent, CommonModule, NgxMasonryModule ,LightgalleryModule,RouterModule],
  templateUrl: './gallery.component.html',
  styleUrl: './gallery.component.css'
})
export class GalleryComponent {
  length = 6;
        images = gallery;

  constructor(private router: Router) {}
  
  ngOnInit(): void {
    //Called after the constructor, initializing input properties, and the first call to ngOnChanges.
    //Add 'implements OnInit' to the class.
    
  }
  
  galleryFilter(category: string) {
    console.log(category);
    if (category !== '') {
      this.images = gallery
        .filter((img) => img.categories.includes(category))
     } else {
      this.images = gallery
    }
  }
  masonryOptions = {
    horizontalOrder: false,
  };
  
  settings = {
    counter: false,
    plugins: [lgZoom],}
  
/*   settings = {
    captions: false,
    lastRow: 'hide',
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
 */  
  onBeforeSlide = (detail: BeforeSlideDetail): void => {
    const { index, prevIndex } = detail;
    console.log(index, prevIndex);
  };
}
