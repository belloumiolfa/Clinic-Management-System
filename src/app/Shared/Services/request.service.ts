import { HttpClient } from "@angular/common/http";
import { Injectable } from "@angular/core";
import emailjs, { EmailJSResponseStatus } from 'emailjs-com';

@Injectable({
  providedIn: "root",
})
export class RequestService {
  private apiUrl: string;

  private serviceID = 'service_4d83z0h';
  private templateID = 'template_w76knto';
  private userID = '9MCoZxeqPqVB35GdE';

  constructor(private httpClient: HttpClient) {
    this.apiUrl = "http://102.211.210.84:8080/api/";
  }
  createAppointment(appoinment: any) {
    return this.httpClient.post<any>(this.apiUrl + "addAppointment", {
      ...appoinment,
    });
  }

  /*

  sendContact(contact: any) {
    return this.httpClient.post<any>(this.apiUrl + "contact", {
      ...contact,
    });
  }

  */



  public sendContact(formData: any): Promise<EmailJSResponseStatus> {

  /*  console.log("data : " ,  formData.name ,
   formData.subject,
    formData.message,
    formData.phone,
   formData.email)
 */
 
     return emailjs.send(this.serviceID, this.templateID,{
       nom:formData.name ,
       sujet:formData.subject,
       message:formData.message,
       tel:formData.phone,
       email:formData.email,
     }, this.userID);
   }


}
