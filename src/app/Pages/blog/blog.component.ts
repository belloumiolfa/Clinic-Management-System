import { Component } from '@angular/core';
import { RouterModule, RouterOutlet } from '@angular/router';
import { HeaderPageComponent } from '../../Shared/header-page/header-page.component';
import { category, postes, tags } from '../../Shared/FackeData/blogPostes';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-blog',
  standalone: true,
  imports: [RouterOutlet, RouterModule, HeaderPageComponent, CommonModule],
  templateUrl: './blog.component.html',
  styleUrl: './blog.component.css'
})
export class BlogComponent {
tags=tags;
category=category
latest=postes.filter(p=>p.latest===true)
}
