import { Component, ElementRef, ViewChild } from "@angular/core";
import { Renderer2 } from "@angular/core";
import { RouterModule } from "@angular/router";
import { AfterViewInit } from "@angular/core";
import { ChangeDetectorRef } from "@angular/core";
@Component({
  selector: "app-main-slider-start",
  standalone: true,
  imports: [RouterModule, ],
  templateUrl: "./main-slider-start.component.html",
  styleUrl: "./main-slider-start.component.css",
})
export class MainSliderStartComponent implements AfterViewInit {

  @ViewChild('myVideo')
  myVideo!: ElementRef;

  constructor(private renderer: Renderer2, private cdRef: ChangeDetectorRef) {}

  ngAfterViewInit() {


    setTimeout(() => {
      const video: HTMLVideoElement = this.myVideo.nativeElement;
  
      // Check if video is loaded and ready to play
      if (video.readyState >= 2) {
        console.log("Video is ready to play");
        this.playVideo(video);
      } else {
        // Listen for the 'canplay' event to know when the video is ready
        this.renderer.listen(video, 'canplay', () => {
          console.log("Video can play");
          this.playVideo(video);
        });
      }
      
      // Force change detection to ensure the view is updated
      this.cdRef.detectChanges();
    }, 1000); // Adjust delay as necessary

    
  }
  
  private playVideo(video: HTMLVideoElement) {
    const media = this.myVideo.nativeElement;
    media.muted = true; // without this line it's not working although I have "muted" in HTML
    media.play();

  }
  

}
