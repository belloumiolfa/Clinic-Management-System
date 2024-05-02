import { CommonModule } from "@angular/common";
import { Component, HostListener } from "@angular/core";
import { RouterModule, RouterOutlet } from "@angular/router";
import { contact } from "../../Shared/FackeData/contact";
import { links } from "../../Shared/FackeData/links";
import { TopHeaderComponent } from "../top-header/top-header.component";
import { NavBarComponent } from "../nav-bar/nav-bar.component";
import { ToTopButtonComponent } from "../to-top-button/to-top-button.component";
import { MenuComponent } from "../menu/menu.component";
import { FooterComponent } from "../footer/footer.component";
import { MobileNavComponent } from "../mobile-nav/mobile-nav.component";
import { SearchPopUpComponent } from "../search-pop-up/search-pop-up.component";

@Component({
  selector: "app-layout",
  standalone: true,
  imports: [
    RouterOutlet,
    RouterModule,
    CommonModule,
    TopHeaderComponent,
    NavBarComponent,
    ToTopButtonComponent,
    MenuComponent,
    FooterComponent,
    MobileNavComponent,
    SearchPopUpComponent,
  ],
  templateUrl: "./layout.component.html",
  styleUrl: "./layout.component.css",
})
export class LayoutComponent {
  contact = contact;
  links = links;

  open: boolean = false;

  openHeader(open: any) {
    this.open = !open;
  }

  search: boolean = false;
  openSearch(search: any) {
    this.search = search;
  }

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
