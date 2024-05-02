import { CommonModule } from "@angular/common";
import { Component } from "@angular/core";
import { soins } from "../../Shared/FackeData/soins";

@Component({
  selector: "app-categories-start",
  standalone: true,
  imports: [CommonModule],
  templateUrl: "./categories-start.component.html",
  styleUrl: "./categories-start.component.css",
})
export class CategoriesStartComponent {
  soins = soins;

}
