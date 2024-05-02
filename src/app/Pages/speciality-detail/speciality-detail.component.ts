import { Component } from "@angular/core";
import { ActivatedRoute } from "@angular/router";
import { postes } from "../../Shared/FackeData/blogPostes";
import { departments } from "../../Shared/FackeData/departments";

@Component({
  selector: "app-speciality-detail",
  standalone: true,
  imports: [],
  templateUrl: "./speciality-detail.component.html",
  styleUrl: "./speciality-detail.component.css",
})
export class SpecialityDetailComponent {
  speciality!: any;
  constructor(private activatedRoute: ActivatedRoute) {
    this.activatedRoute.params.subscribe((params) => {
      const id = params["id"];
      console.log(id);

      this.speciality = departments.filter((p) => p.id === id)[0];
      console.log(this.speciality);
    });
  }
}
