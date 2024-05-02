import { CommonModule } from "@angular/common";
import { Component } from "@angular/core";
import { RouterModule } from "@angular/router";
import { postes } from "../../Shared/FackeData/blogPostes";

@Component({
  selector: "app-blog-start",
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: "./blog-start.component.html",
  styleUrl: "./blog-start.component.css",
})
export class BlogStartComponent {
  posts = postes.filter((post) => post.latest === true);
}
