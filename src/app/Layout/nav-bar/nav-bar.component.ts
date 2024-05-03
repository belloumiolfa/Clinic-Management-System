import { CommonModule } from "@angular/common";
import {
  Component,
  EventEmitter,
  HostListener,
  Input,
  Output,
} from "@angular/core";
import { RouterModule } from "@angular/router";
import { MenuComponent } from "../menu/menu.component";

@Component({
  selector: "app-nav-bar",
  standalone: true,
  imports: [CommonModule, RouterModule, MenuComponent],
  templateUrl: "./nav-bar.component.html",
  styleUrl: "./nav-bar.component.css",
})
export class NavBarComponent {
  @Input() scrolled!: boolean;
  @Input() opened!: boolean;
  
  @Output() open = new EventEmitter<boolean>();
  @Output() search = new EventEmitter<boolean>();

  openHeader(open: any) {
    this.open.emit(!open);
  }
  searchPopUp() {
    this.search.emit(true);
  }
}
