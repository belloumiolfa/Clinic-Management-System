import { NoopAnimationPlayer } from "@angular/animations";
import { Component } from "@angular/core";
import { RouterOutlet } from "@angular/router";
import { NgwWowModule, NgwWowService } from "ngx-wow";

@Component({
  selector: "app-root",
  standalone: true,
  imports: [RouterOutlet],
  templateUrl: "./app.component.html",
  styleUrl: "./app.component.css",
})
export class AppComponent {
  title = "Adelclinic";

  constructor(private wowService: NgwWowService) {
    this.wowService.init();
  }
}
