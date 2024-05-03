import { Component } from "@angular/core";
import { departments } from "../../Shared/FackeData/departments";
import { CommonModule } from "@angular/common";
import { RouterModule, RouterOutlet } from "@angular/router";
import { HeaderPageComponent } from "../../Shared/header-page/header-page.component";
import { ActionStartComponent } from "../../Components/action-start/action-start.component";

@Component({
  selector: "app-specialities",
  standalone: true,
  imports: [CommonModule, RouterModule, HeaderPageComponent, RouterOutlet,ActionStartComponent],
  templateUrl: "./specialities.component.html",
  styleUrl: "./specialities.component.css",
})
export class SpecialitiesComponent {
  ngOnInit(): void {
    //Called after the constructor, initializing input properties, and the first call to ngOnChanges.
    //Add 'implements OnInit' to the class.
    window.scroll({ top: 0, behavior: "smooth" });
  }
}
