import { CommonModule } from "@angular/common";
import { Component } from "@angular/core";
import { contact } from "../../Shared/FackeData/contact";

@Component({
  selector: "app-top-header",
  standalone: true,
  imports: [CommonModule],
  templateUrl: "./top-header.component.html",
  styleUrl: "./top-header.component.css",
})
export class TopHeaderComponent {
  contact = contact;
}
