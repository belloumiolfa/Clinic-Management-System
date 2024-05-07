import { CommonModule } from "@angular/common";
import { Component } from "@angular/core";
import { RouterModule } from "@angular/router";
import { contact } from "../../Shared/FackeData/contact";
import { links } from "../../Shared/FackeData/links";
import { departments } from "../../Shared/FackeData/departments";

@Component({
  selector: "app-footer",
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: "./footer.component.html",
  styleUrl: "./footer.component.css",
})
export class FooterComponent {
  contact = contact;
  links = links;
  department=departments
}
