import { HttpClient } from "@angular/common/http";
import { Injectable } from "@angular/core";

@Injectable({
  providedIn: "root",
})
export class RequestService {
  private apiUrl: string;

  constructor(private httpClient: HttpClient) {
    this.apiUrl = "http://102.211.210.84:8080/api/";
  }
  createAppointment(appoinment: any) {
    return this.httpClient.post<any>(this.apiUrl + "addAppointment", {
      ...appoinment,
    });
  }

  sendContact(contact: any) {
    return this.httpClient.post<any>(this.apiUrl + "contact", {
      ...contact,
    });
  }
}
