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
import { PageComponent } from './pages/page.component';
import { PAGES } from './pages/pages.data';
import { SchoolComponent } from './school/school.component';
// import { EnquiryComponent } from './enquiry/enquiry.component';




const routes: Routes = [
  {path: '', component:HomeComponent, data: {title: 'GMAT Preparation and MBA Admission Consulting | GMATclap', description: 'Expert GMAT preparation and personalised guidance for MBA and Master’s admissions. Book a free demo or get a free profile evaluation.'}},
  {path: 'about', component:AboutComponent, data: {title: 'About GMATclap | Raaj Tomar, IIM Ahmedabad', description: 'GMATclap helps ambitious learners prepare for the GMAT and navigate business-school admissions. Founder and lead trainer Raaj Tomar: MBA, IIM Ahmedabad; B.Tech, JEC Jabalpur.'}},
  {path: 'admission', component:AdmissionComponent, data: {title: 'MBA and Master’s Admission Consulting | GMATclap', description: 'Build an application that tells your real story: programme shortlisting, essays, résumé and interview preparation for MBA, ISB, IIM and Master’s applicants.'}},
  {path: 'blog',component:BlogComponent},
  {path: 'blog/topic/:topic', component:BlogComponent},
  {path: 'blog/:slug', component:BlogPostComponent},
  
  {path: 'home', component:HomeComponent, data: {title: 'GMAT Coaching & MBA Admission Consulting | GMATclap', canonicalPath: '/', noindex: true}},
  {path: 'gmatofferings', component:GmatofferingsComponent, data: {title: 'GMAT Courses: Live Classes, Tutoring and Practice | GMATclap', description: 'Compare GMAT live classes, one-to-one tutoring and TestPlus: live hours, tests and support. Request a demo for the course that fits your test date.'}},
  {path: 'gmatstructure', component:GmatstructureComponent, data: {title: 'GMAT Focus Edition Structure & Sections | GMATclap', description: 'GMAT Focus Edition at a glance: 21 Quant, 23 Verbal and 20 Data Insights questions, 45 minutes each, 2 hours 15 minutes in all, scores from 205 to 805.'}},
  {path: 'pedagogy', component:PedagogyComponent, data: {title: 'How We Teach GMAT | GMATclap', description: 'Diagnose your starting point, learn the underlying concepts, practise strategically and review performance with timed tests and an error log.'}},
  {path: 'enquiry', component:EnquiryComponent, data: {title: 'Contact GMATclap: Book a Demo or Discuss Your Application | GMATclap', description: 'Ask GMATclap about GMAT classes, MBA application packages, ISB, essay review or interview preparation.'}},
  {path: 'gmatquestions', component:GmatquestionsComponent, data: {title: 'Official GMAT Questions by Topic | GMATclap', description: 'Links to official GMAT questions from the Official Guides and reviews, sorted by section, type and difficulty, for GMAT practice.'}},
  {path: 'contactus', component:ContactusComponent, data: {title: 'Contact GMATclap', description: 'Contact GMATclap about GMAT coaching and MBA admission consulting.'}},
  {path: 'privacy-policy', component:PrivacypolicyComponent, data: {title: 'Privacy Policy | GMATclap', description: 'How GMATclap collects and uses information from website visitors and enquiries.'}},
  
  {path: 'master-gmat-with-raaj', component:GmatmasteryComponent, data: {title: 'Master GMAT with Raaj | GMATclap', description: 'GMAT preparation with Raaj Tomar, IIM Ahmedabad alumnus with 15+ years of GMAT teaching experience.'}},
  {path: 'studentRegistration', component:StudentRegisterComponent, data: {title: 'Student Registration | GMATclap', noindex: true}},
  {path: 'universities', component:UniversitiesComponent, data: {title: 'Business School Directory: MBA and Master’s Programmes | GMATclap', description: 'Browse M7, S15, E10, A5, India and other MBA and Master’s programmes, each linked to its official application page.'}},
  {path: 'adminlogin', component:AdminComponent, data: {title: 'Admin | GMATclap', noindex: true}},
  {path: 'results', component:ResultsComponent, data: {title: 'GMAT Scores and MBA Admissions Stories | GMATclap', description: 'GMAT scores and business school admits of GMATclap students, shown with their permission.'}},
  {path: 'free-profile-evaluation', component:ProfileEvaluationComponent, data: {title: 'Free MBA and Master’s Profile Evaluation | GMATclap', description: 'Find out where your profile stands: plausible programme directions, areas to strengthen and sensible next steps, reviewed by a person. Complimentary, not an admissions prediction.'}},
  ...PAGES.map((p) => ({ path: p.path, component: PageComponent, data: { page: p.key, title: p.title, description: p.description } })),
  {path: 'admission/deadlines', component:UniversitiesComponent, data: {tracker: true, title: 'MBA and Master’s Application Deadlines | GMATclap', description: 'Upcoming MBA and Master’s application deadlines with a direct link to each school’s official calendar. Dates shown only after we check them.'}},
  {path: 'universities/:id', component:SchoolComponent, data: {title: 'Programme profile | GMATclap', noindex: true}},
  {path: 'privacy', redirectTo: 'privacy-policy', pathMatch: 'full'},
  // Staging-only guide URLs from the first draft (never live) now live under /admission.
  {path: 'mba', redirectTo: 'admission/mba', pathMatch: 'full'},
  {path: 'mba/full-time', redirectTo: 'admission/mba', pathMatch: 'full'},
  {path: 'masters', redirectTo: 'admission/masters', pathMatch: 'full'},
  {path: 'masters/:any', redirectTo: 'admission/masters'},
  
  
  
  {path: 'gmat', component:GmatComponent, data: {title: 'GMAT Focus Edition Structure & Sections | GMATclap', canonicalPath: '/gmatstructure', noindex: true}},
  {path: 'not-found', component:NotfoundComponent, data: {title: 'Page not found | GMATclap', noindex: true}},
  {path: "**",component:NotfoundComponent, data: {title: 'Page not found | GMATclap', noindex: true}},

];

@NgModule({
  imports: [RouterModule.forRoot(routes, { anchorScrolling: 'enabled', scrollPositionRestoration: 'enabled' })],
  exports: [RouterModule]
})
export class AppRoutingModule { }
