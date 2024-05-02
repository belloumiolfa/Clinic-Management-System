import { CommonModule } from "@angular/common";
import { Component, EventEmitter, Input, Output } from "@angular/core";
import { RouterModule } from "@angular/router";
import { links } from "../../Shared/FackeData/links";

@Component({
  selector: "app-menu",
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: "./menu.component.html",
  styleUrl: "./menu.component.css",
})
export class MenuComponent {
  links = links;
  @Input() mobile!: boolean;

  @Output() valueChange: EventEmitter<boolean> = new EventEmitter<boolean>();

  open: boolean = false;
  openHeader(open: boolean) {
    this.valueChange.emit(!open);
  }

  expand: boolean = false;
  expandSubLinks(arg0: any) {
    this.expand = !arg0;
  }
}
