import { CommonModule } from "@angular/common";
import { Component, Input } from "@angular/core";

@Component({
  selector: "app-to-top-button",
  standalone: true,
  imports: [CommonModule],
  templateUrl: "./to-top-button.component.html",
  styleUrl: "./to-top-button.component.css",
})
export class ToTopButtonComponent {
  // Scroll to top function
  scrollToTop() {
    window.scroll({ top: 0, behavior: "smooth" });
  }
  @Input() scrolled!: boolean;
}
