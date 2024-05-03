import { Component } from "@angular/core";
import { ActivatedRoute, RouterModule } from "@angular/router";
import { departments } from "../../Shared/FackeData/departments";
import { CommonModule } from "@angular/common";

@Component({
  selector: "app-speciality-detail",
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: "./speciality-detail.component.html",
  styleUrl: "./speciality-detail.component.css",
})
export class SpecialityDetailComponent {
  selected!: string;
  departments = departments;
  speciality!: any;
  constructor(private activatedRoute: ActivatedRoute) {
    this.activatedRoute.params.subscribe((params) => {
      const id = params["id"];
      this.selected = id;
      this.speciality = departments.filter((p) => p.id === id)[0];
    });
  }
}
