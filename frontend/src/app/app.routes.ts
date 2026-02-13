import { Routes } from '@angular/router';
import { StudentsComponent } from './students/students.component';
import { OffersComponent } from './offers/offers.component';
import { RecommendationsComponent } from './recommendations/recommendations.component';

export const routes: Routes = [
  { path: 'students', component: StudentsComponent },
  { path: 'offers', component: OffersComponent },
  { path: 'recommendations', component: RecommendationsComponent },
  { path: '', redirectTo: 'students', pathMatch: 'full' }
];
