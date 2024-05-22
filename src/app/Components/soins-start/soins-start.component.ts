import { Component } from "@angular/core";
import { soins } from "../../Shared/FackeData/soins";
import { RouterModule } from "@angular/router";
import { CommonModule } from "@angular/common";


@Component({
  selector: "app-soins-start",
  standalone: true,
  imports: [RouterModule, CommonModule],
  templateUrl: "./soins-start.component.html",
  styleUrl: "./soins-start.component.css",
})
export class SoinsStartComponent {
  soins = soins;
}
