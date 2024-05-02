import { Component } from "@angular/core";
import { ActivatedRoute, RouterModule } from "@angular/router";
import { postes } from "../../Shared/FackeData/blogPostes";
import { CommonModule } from "@angular/common";
import { contact } from "../../Shared/FackeData/contact";

@Component({
  selector: "app-post-detail",
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: "./post-detail.component.html",
  styleUrl: "./post-detail.component.css",
})
export class PostDetailComponent {
  contact = contact;
  post!: any;
  constructor(private activatedRoute: ActivatedRoute) {
    this.activatedRoute.params.subscribe((params) => {
      const id = params["id"];
      console.log(id);

      this.post = postes.filter((p) => p.id === id)[0];
      console.log(this.post);
    });
  }

  ngOnInit() {}
}
