import { Component } from '@angular/core';
import { HeaderPageComponent } from '../../Shared/header-page/header-page.component';
import { CommonModule } from '@angular/common';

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
import { LightgalleryModule } from 'lightgallery/angular';
import { NgxMasonryModule } from 'ngx-masonry';


import { BrowserAnimationsModule } from '@angular/platform-browser/animations';




@Component({
  selector: 'app-gallery',
  standalone: true,
  imports: [HeaderPageComponent, CommonModule,LightgalleryModule,RouterModule,
     NgxMasonryModule ],
  templateUrl: './gallery.component.html',
  styleUrl: './gallery.component.css'
})
export class GalleryComponent {

  masonryItems = [
    { title: 'item 1' },
    { title: 'item 2' },
    { title: 'item 3' },
  ];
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


  private urls: string[] = [
    'https://www.ogttx.org/wp-content/themes/ogt/media/_frontend/img/bkg.jpg',
    'http://www.magicalkenya.com/wp-content/uploads/2014/08/homebannerimg4.jpg',
    'https://media.gadventures.com/media-server/cache/12/59/12591a5497a563245d0255824103842e.jpg',
    'https://i.pinimg.com/originals/1c/aa/c5/1caac55143e3e11461c6ae5962403deb.jpg',
    'http://littleguyintheeye.com/wp-content/uploads/2014/08/nature-3.jpg',
];


  
/*  settings = {
    counter: false,
    plugins: [lgZoom],} */
  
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


  masonryOptions = {
    horizontalOrder: true,
    
    percentPosition: true,
    gutter: 10,  // Adjust gutter as needed
   
    
   

    
  };


}
