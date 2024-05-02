import { CommonModule } from "@angular/common";
import { Component } from "@angular/core";
import { RouterModule } from "@angular/router";
import { departments } from "../../Shared/FackeData/departments";

@Component({
  selector: "app-speciality-list",
  standalone: true,
  imports: [RouterModule, CommonModule],
  templateUrl: "./speciality-list.component.html",
  styleUrl: "./speciality-list.component.css",
})
export class SpecialityListComponent {
  departments = departments;
}
