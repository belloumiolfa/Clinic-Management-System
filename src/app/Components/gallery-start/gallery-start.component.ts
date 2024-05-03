import { CommonModule } from "@angular/common";
import { Component } from "@angular/core";
import { gallery } from "../../Shared/FackeData/gallery";

@Component({
  selector: "app-gallery-start",
  standalone: true,
  imports: [CommonModule,],
  templateUrl: "./gallery-start.component.html",
  styleUrl: "./gallery-start.component.css",
})
export class GalleryStartComponent {
  gallery = gallery.slice(0, 5);
}
