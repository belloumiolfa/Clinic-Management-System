import { ApplicationConfig } from "@angular/core";
import { provideRouter } from "@angular/router";

import { routes } from "./app.routes";
import { NgwWowModule, NgwWowService } from "ngx-wow";

export const appConfig: ApplicationConfig = {
  providers: [provideRouter(routes),  ],
};
