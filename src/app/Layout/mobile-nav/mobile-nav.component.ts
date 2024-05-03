import { CommonModule } from "@angular/common";
import { Component, Input } from "@angular/core";
import { RouterModule } from "@angular/router";
import { contact } from "../../Shared/FackeData/contact";
import { MenuComponent } from "../menu/menu.component";

@Component({
  selector: "app-mobile-nav",
  standalone: true,
  imports: [CommonModule, RouterModule, MenuComponent],
  templateUrl: "./mobile-nav.component.html",
  styleUrl: "./mobile-nav.component.css",
})
export class MobileNavComponent {
  contact = contact;
  @Input() open!: boolean;
  
  openHeader(open: any) {
    this.open = !open;
  }
}
