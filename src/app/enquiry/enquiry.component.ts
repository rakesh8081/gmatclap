import { Component } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { AnalyticsService } from '../analytics.service';
import { getAttribution } from '../attribution';

@Component({
  selector: 'app-enquiry',
  templateUrl: './enquiry.component.html',
  styleUrls: ['./enquiry.component.css']
})
export class EnquiryComponent {
  formData: any = {};

  constructor(private http: HttpClient, private analytics: AnalyticsService) {}

  submitForm() {
    this.http.post<any>('/api/enquiry.php', { ...this.formData, ...getAttribution(), form: 'enquiry' }).subscribe(
      response => {
        this.analytics.lead('enquiry');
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
