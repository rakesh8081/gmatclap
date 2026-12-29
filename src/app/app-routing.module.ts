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
import { ProgrammeComponent } from './programmes/programme.component';
import { PROGRAMMES } from './programmes/programmes.data';
// import { EnquiryComponent } from './enquiry/enquiry.component';




const routes: Routes = [
  {path: '', component:HomeComponent, data: {title: 'GMAT Coaching and MBA Admissions Consulting | GMATclap', description: 'Compare MBA and master’s programmes, plan your GMAT preparation and get feedback on your application from Raaj Tomar (IIM Ahmedabad).'}},
  {path: 'about', component:AboutComponent, data: {title: 'About GMATclap | Raaj Tomar, IIM Ahmedabad', description: 'GMATclap was founded by Raaj Tomar, IIM Ahmedabad alumnus with over 15 years of GMAT preparation and admission consulting experience at IMS, CL and Leverage Edu.'}},
  {path: 'admission', component:AdmissionComponent, data: {title: 'MBA Admissions Consulting with Raaj Tomar | GMATclap', description: 'Choose programmes, explain your career plans and see a sample review. ISB PGP support and application packages from ₹40,000. Free profile evaluation.'}},
  {path: 'blog',component:BlogComponent},
  {path: 'blog/topic/:topic', component:BlogComponent},
  {path: 'blog/:slug', component:BlogPostComponent},
  
  {path: 'home', component:HomeComponent, data: {title: 'GMAT Coaching & MBA Admission Consulting | GMATclap', canonicalPath: '/', noindex: true}},
  {path: 'gmatofferings', component:GmatofferingsComponent, data: {title: 'Online GMAT Classes and Personal Tutoring | GMATclap', description: 'Compare GMAT live classes, one-to-one tutoring and TestPlus: live hours, tests and support. Request a demo for the course that fits your test date.'}},
  {path: 'gmatstructure', component:GmatstructureComponent, data: {title: 'GMAT Focus Edition Structure & Sections | GMATclap', description: 'GMAT Focus Edition at a glance: 21 Quant, 23 Verbal and 20 Data Insights questions, 45 minutes each, 2 hours 15 minutes in all, scores from 205 to 805.'}},
  {path: 'pedagogy', component:PedagogyComponent, data: {title: 'How We Teach GMAT: the D-C-A-T Method | GMATclap', description: 'GMATclap\'s teaching method: Demo and Diagnosis, Concept, Application and Test, with topic tests, mock tests and revision classes.'}},
  {path: 'enquiry', component:EnquiryComponent, data: {title: 'Enquire About GMAT Classes or Admissions Help | GMATclap', description: 'Ask GMATclap about GMAT classes, MBA application packages, ISB, essay review or interview preparation.'}},
  {path: 'gmatquestions', component:GmatquestionsComponent, data: {title: 'Official GMAT Questions by Topic | GMATclap', description: 'Links to official GMAT questions from the Official Guides and reviews, sorted by section, type and difficulty, for GMAT practice.'}},
  {path: 'contactus', component:ContactusComponent, data: {title: 'Contact GMATclap', description: 'Contact GMATclap about GMAT coaching and MBA admission consulting.'}},
  {path: 'privacy-policy', component:PrivacypolicyComponent, data: {title: 'Privacy Policy | GMATclap', description: 'How GMATclap collects and uses information from website visitors and enquiries.'}},
  
  {path: 'master-gmat-with-raaj', component:GmatmasteryComponent, data: {title: 'Master GMAT with Raaj | GMATclap', description: 'GMAT preparation with Raaj Tomar, IIM Ahmedabad alumnus with 15+ years of GMAT teaching experience.'}},
  {path: 'studentRegistration', component:StudentRegisterComponent, data: {title: 'Student Registration | GMATclap', noindex: true}},
  {path: 'universities', component:UniversitiesComponent, data: {title: 'MBA Deadlines and Business Schools | GMATclap', description: 'The next official MBA application deadline for top business schools in the US, Europe, Asia and India, with links to each school’s official page.'}},
  {path: 'adminlogin', component:AdminComponent, data: {title: 'Admin | GMATclap', noindex: true}},
  {path: 'results', component:ResultsComponent, data: {title: 'GMAT Scores and MBA Admissions Stories | GMATclap', description: 'GMAT scores and business school admits of GMATclap students, shown with their permission.'}},
  {path: 'free-profile-evaluation', component:ProfileEvaluationComponent, data: {title: 'Free MBA Profile Evaluation | GMATclap', description: 'Tell us about your experience and plans. Raaj Tomar suggests a preliminary school list, a GMAT target if relevant and what to work on next. No charge.'}},
  ...PROGRAMMES.map((p) => ({ path: p.path, component: ProgrammeComponent, data: { programme: p.key, title: p.title, description: p.description } })),
  
  
  
  {path: 'gmat', component:GmatComponent, data: {title: 'GMAT Focus Edition Structure & Sections | GMATclap', canonicalPath: '/gmatstructure', noindex: true}},
  {path: 'not-found', component:NotfoundComponent, data: {title: 'Page not found | GMATclap', noindex: true}},
  {path: "**",component:NotfoundComponent, data: {title: 'Page not found | GMATclap', noindex: true}},

];

@NgModule({
  imports: [RouterModule.forRoot(routes, { anchorScrolling: 'enabled', scrollPositionRestoration: 'enabled' })],
  exports: [RouterModule]
})
export class AppRoutingModule { }
