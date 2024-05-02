import { CommonModule } from "@angular/common";
import { Component } from "@angular/core";
import { RouterModule } from "@angular/router";
import { departments } from "../../Shared/FackeData/departments";

@Component({
  selector: "app-specialities-start",
  standalone: true,
  imports: [RouterModule, CommonModule],
  templateUrl: "./specialities-start.component.html",
  styleUrl: "./specialities-start.component.css",
})
export class SpecialitiesStartComponent {
  departments = departments;
}
