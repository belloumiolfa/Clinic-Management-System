import { Routes } from "@angular/router";
import { LayoutComponent } from "./Layout/layout/layout.component";
import { HomeComponent } from "./Pages/home/home.component";
import { AboutComponent } from "./Pages/about/about.component";
import { AppointmentComponent } from "./Pages/appointment/appointment.component";
import { SpecialitiesComponent } from "./Pages/specialities/specialities.component";
import { TeamComponent } from "./Pages/team/team.component";
import { BlogComponent } from "./Pages/blog/blog.component";
import { ContactComponent } from "./Pages/contact/contact.component";
import { BlogContentComponent } from "./Pages/blog-content/blog-content.component";
import { PostDetailComponent } from "./Pages/post-detail/post-detail.component";
import { SpecialityListComponent } from "./Pages/speciality-list/speciality-list.component";
import { SpecialityDetailComponent } from "./Pages/speciality-detail/speciality-detail.component";
import { GalleryComponent } from "./Pages/gallery/gallery.component";
import { SoinsComponent } from "./Pages/soins/soins.component";
export const routes: Routes = [
  {
    
    path: "",
    component: LayoutComponent,
   
    children: [
      { path: "", component: HomeComponent },
      { path: "about", component: AboutComponent },
      { path: "appointment", component: AppointmentComponent },
      {
        path: "specialities",
        component: SpecialitiesComponent,
        children: [
          { path: "", component: SpecialityListComponent },
          { path: ":id", component: SpecialityDetailComponent },
        ],
      },
      { path: "team", component: TeamComponent },
      {
        path: "blog",
        component: BlogComponent,
        children: [
          { path: "", component: BlogContentComponent },
          { path: ":id", component: PostDetailComponent },
        ],
      },
      { path: "contact", component: ContactComponent },
      { path: "gallery", component: GalleryComponent },
      { path: "soins", component: SoinsComponent },
    ],
  },
];
