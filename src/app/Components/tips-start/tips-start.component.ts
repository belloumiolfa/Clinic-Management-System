import { Component } from "@angular/core";
import { tips } from "../../Shared/FackeData/tips";
import { CommonModule } from "@angular/common";

@Component({
  selector: "app-tips-start",
  standalone: true,
  imports: [CommonModule],
  templateUrl: "./tips-start.component.html",
  styleUrl: "./tips-start.component.css",
})
export class TipsStartComponent {
  selectedTip = 3;
  tips = tips.slice(2);
  choiseTips(id: number) {
    this.selectedTip = id;
  }
}
