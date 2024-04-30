import { Routes } from "@angular/router";
import { LayoutComponent } from "./Layout/layout/layout.component";
import { HomeComponent } from "./Pages/home/home.component";
import { ClinicComponent } from "./Pages/clinic/clinic.component";
import { AboutComponent } from "./Pages/about/about.component";
import { AppointmentComponent } from "./Pages/appointment/appointment.component";
import { SpecialitiesComponent } from "./Pages/specialities/specialities.component";
import { TeamComponent } from "./Pages/team/team.component";
import { BlogComponent } from "./Pages/blog/blog.component";
import { ContactComponent } from "./Pages/contact/contact.component";

export const routes: Routes = [
  {
    path: "",
    component: LayoutComponent,
    children: [
      { path: "", component: HomeComponent },
      {
        path: "clinic",
        component: ClinicComponent,
      },
      { path: "about", component: AboutComponent },
      { path: "appointment", component: AppointmentComponent },
      { path: "specialities", component: SpecialitiesComponent },
      { path: "team", component: TeamComponent },
      {
        path: "blog",
        component: BlogComponent,
        children: [
          { path: "", component: BlogComponent },
          { path: ":id", component: BlogComponent },
        ],
      },
      { path: "contact", component: ContactComponent },
    ],
  },
];
