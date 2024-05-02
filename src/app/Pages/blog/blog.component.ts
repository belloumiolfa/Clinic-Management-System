import { Component } from "@angular/core";
import { RouterModule, RouterOutlet } from "@angular/router";
import { HeaderPageComponent } from "../../Shared/header-page/header-page.component";
import { category, postes, tags } from "../../Shared/FackeData/blogPostes";
import { CommonModule } from "@angular/common";

@Component({
  selector: "app-blog",
  standalone: true,
  imports: [RouterOutlet, RouterModule, HeaderPageComponent, CommonModule],
  templateUrl: "./blog.component.html",
  styleUrl: "./blog.component.css",
})
export class BlogComponent {
  tags = tags;
  category = category;
  latest = postes.filter((p) => p.latest === true);
  ngOnInit(): void {
    //Called after the constructor, initializing input properties, and the first call to ngOnChanges.
    //Add 'implements OnInit' to the class.
    window.scroll({ top: 0, behavior: "smooth" });

  }
}
