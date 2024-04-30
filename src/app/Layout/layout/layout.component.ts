import { CommonModule } from "@angular/common";
import { Component, HostListener } from "@angular/core";
import { RouterModule, RouterOutlet } from "@angular/router";
import { contact } from "../../Shared/FackeData/contact";
import { links } from "../../Shared/FackeData/links";

@Component({
  selector: "app-layout",
  standalone: true,
  imports: [RouterOutlet, RouterModule, CommonModule],
  templateUrl: "./layout.component.html",
  styleUrl: "./layout.component.css",
})
export class LayoutComponent {
  contact = contact;
  links = links;
  
  scrolled = false;
  @HostListener("window:scroll", [])
  onWindowScroll() {
    if (window.scrollY > 0) {
      this.scrolled = true;
    } else {
      this.scrolled = false;
    }
  }
}
