import { Component, NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { HomeComponent } from './home/home.component';
import { AboutComponent } from './about/about.component';
import { EnquiryComponent } from './enquiry/enquiry.component';
import { AdmissionComponent } from './admission/admission.component';
import { BlogComponent } from './blog/blog.component';
import { GmatofferingsComponent } from './gmatofferings/gmatofferings.component';
import { GmatstructureComponent } from './gmatstructure/gmatstructure.component';
import { PedagogyComponent } from './pedagogy/pedagogy.component';
import { GmatComponent } from './gmat/gmat.component';
import { GmatquestionsComponent } from './gmatquestions/gmatquestions.component';
import { GmatmasteryComponent } from './gmatmastery/gmatmastery.component';
import { NotfoundComponent } from './notfound/notfound.component';
import { PrivacypolicyComponent } from './privacypolicy/privacypolicy.component';
import { ContactusComponent } from './contactus/contactus.component';
import { StudentRegisterComponent } from './student-register/student-register.component';
import { UniversitiesComponent } from './universities/universities.component';
import { AdminComponent } from './admin/admin.component';
import { ResultsComponent } from './results/results.component';
import { ProfileEvaluationComponent } from './profile-evaluation/profile-evaluation.component';
import { BlogPostComponent } from './blog/blog-post.component';
// import { EnquiryComponent } from './enquiry/enquiry.component';




const routes: Routes = [
  {path: '', component:HomeComponent, data: {title: 'GMAT Coaching & MBA Admission Consulting | GMATclap', description: 'Online GMAT coaching and MBA admission consulting by Raaj Tomar, IIM Ahmedabad alumnus with 15+ years of experience. Live classes, mock tests and 1-on-1 mentoring.'}},
  {path: 'about', component:AboutComponent, data: {title: 'About GMATclap | Raaj Tomar, IIM Ahmedabad', description: 'GMATclap was founded by Raaj Tomar, IIM Ahmedabad alumnus with over 15 years of GMAT preparation and admission consulting experience at IMS, CL and Leverage Edu.'}},
  {path: 'admission', component:AdmissionComponent, data: {title: 'MBA Admission Consultants in India | GMATclap', description: 'MBA admission consulting from GMATclap: profile evaluation, school selection, career story, essays and interview preparation for top business schools.'}},
  {path: 'blog',component:BlogComponent},
  {path: 'blog/topic/:topic', component:BlogComponent},
  {path: 'blog/:slug', component:BlogPostComponent},
  
  {path: 'home', component:HomeComponent, data: {title: 'GMAT Coaching & MBA Admission Consulting | GMATclap', canonicalPath: '/', noindex: true}},
  {path: 'gmatofferings', component:GmatofferingsComponent, data: {title: 'Online GMAT Coaching & Personal Tutoring | GMATclap', description: 'GMAT live classes on Zoom covering Quant, Verbal and Data Insights, plus 1-on-1 personal tuition, mock test analysis and unlimited revision classes.'}},
  {path: 'gmatstructure', component:GmatstructureComponent, data: {title: 'GMAT Focus Edition Structure & Sections | GMATclap', description: 'GMAT Focus Edition at a glance: 3 sections, 64 questions, 2 hours 15 minutes, scores from 205 to 805, and the topics in Quant, Verbal and Data Insights.'}},
  {path: 'pedagogy', component:PedagogyComponent, data: {title: 'How We Teach GMAT: the D-C-A-T Method | GMATclap', description: 'GMATclap\'s teaching method: Demo and Diagnosis, Concept, Application and Test, with topic tests, mock tests and revision classes.'}},
  {path: 'enquiry', component:EnquiryComponent, data: {title: 'Enquire About GMAT Coaching | GMATclap', description: 'Send GMATclap your questions about GMAT coaching or MBA admission consulting, and the team will get back to you.'}},
  {path: 'gmatquestions', component:GmatquestionsComponent, data: {title: 'Official GMAT Questions by Topic | GMATclap', description: 'Links to official GMAT questions from the Official Guides and reviews, sorted by section, type and difficulty, for GMAT practice.'}},
  {path: 'contactus', component:ContactusComponent, data: {title: 'Contact GMATclap', description: 'Contact GMATclap about GMAT coaching and MBA admission consulting.'}},
  {path: 'privacy-policy', component:PrivacypolicyComponent, data: {title: 'Privacy Policy | GMATclap', description: 'How GMATclap collects and uses information from website visitors and enquiries.'}},
  
  {path: 'master-gmat-with-raaj', component:GmatmasteryComponent, data: {title: 'Master GMAT with Raaj | GMATclap', description: 'GMAT preparation with Raaj Tomar, IIM Ahmedabad alumnus with 15+ years of GMAT teaching experience.'}},
  {path: 'studentRegistration', component:StudentRegisterComponent, data: {title: 'Student Registration | GMATclap', noindex: true}},
  {path: 'universities', component:UniversitiesComponent, data: {title: 'Top Business Schools & MBA Events | GMATclap', description: 'Top business schools in the US, Europe and Asia, with links to their upcoming MBA admission events.'}},
  {path: 'adminlogin', component:AdminComponent, data: {title: 'Admin | GMATclap', noindex: true}},
  {path: 'results', component:ResultsComponent},
  {path: 'free-profile-evaluation', component:ProfileEvaluationComponent},
  
  
  
  {path: 'gmat', component:GmatComponent, data: {title: 'GMAT Focus Edition Structure & Sections | GMATclap', canonicalPath: '/gmatstructure', noindex: true}},
  {path: 'not-found', component:NotfoundComponent, data: {title: 'Page not found | GMATclap', noindex: true}},
  {path: "**",component:NotfoundComponent, data: {title: 'Page not found | GMATclap', noindex: true}},

];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
