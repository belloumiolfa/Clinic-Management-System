import { Component } from '@angular/core';
import { HeaderPageComponent } from "../../Shared/header-page/header-page.component";
import { RouterModule, RouterOutlet } from "@angular/router";
import { CommonModule } from '@angular/common';
import { soins } from '../../Shared/FackeData/soins';
import { ActionStartComponent } from '../../Components/action-start/action-start.component';
@Component({
  selector: 'app-soins',
  standalone: true,
  imports: [RouterOutlet, RouterModule, HeaderPageComponent, CommonModule, ActionStartComponent],
  templateUrl: './soins.component.html',
  styleUrl: './soins.component.css'
})
export class SoinsComponent {

  soins = soins;


  ngOnInit(): void {
    //Called after the constructor, initializing input properties, and the first call to ngOnChanges.
    //Add 'implements OnInit' to the class.
    window.scroll({ top: 0, behavior: "smooth" });

  }
}
