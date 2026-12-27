import { Component } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { AnalyticsService } from '../analytics.service';
import { getAttribution } from '../attribution';



@Component({
  selector: 'app-contactus',
  templateUrl: './contactus.component.html',
  styleUrls: ['./contactus.component.css']
})
export class ContactusComponent {
  formData: any = {};

  constructor(private http: HttpClient, private analytics: AnalyticsService) {}

  submitForm() {
    this.http.post<any>('/api/enquiry.php', { ...this.formData, ...getAttribution(), form: 'contact' }).subscribe(
      response => {
        this.analytics.lead('contact');
        alert('Enquiry submitted successfully!');
        // Reset form data after successful submission
        this.formData = {};
      },
      error => {
        console.error(error);
        alert('An error occurred while submitting the enquiry.');
      }
    );
  }
}

