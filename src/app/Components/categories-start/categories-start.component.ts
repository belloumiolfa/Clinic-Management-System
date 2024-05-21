import { CommonModule } from "@angular/common";
import { Component } from "@angular/core";
import { soins } from "../../Shared/FackeData/soins";
import { RouterModule } from "@angular/router";

@Component({
  selector: "app-categories-start",
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: "./categories-start.component.html",
  styleUrl: "./categories-start.component.css",
})
export class CategoriesStartComponent {
  soins = soins;

}
