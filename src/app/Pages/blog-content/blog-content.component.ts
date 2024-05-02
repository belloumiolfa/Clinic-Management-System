import { Component } from '@angular/core';
import { postes } from '../../Shared/FackeData/blogPostes';
import { RouterModule } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-blog-content',
  standalone: true,
  imports: [RouterModule,CommonModule],
  templateUrl: './blog-content.component.html',
  styleUrl: './blog-content.component.css'
})
export class BlogContentComponent {
  posts=postes

}
