import { Component, EventEmitter, Input, Output } from "@angular/core";

@Component({
  selector: "app-search-pop-up",
  standalone: true,
  imports: [],
  templateUrl: "./search-pop-up.component.html",
  styleUrl: "./search-pop-up.component.css",
})
export class SearchPopUpComponent {
  @Input() search!: boolean;
  @Output() close=new EventEmitter<boolean>
  closeSearch(){
    this.close.emit(false)
  }
}
