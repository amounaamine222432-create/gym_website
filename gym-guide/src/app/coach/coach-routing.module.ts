import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';


import { CoachHomeComponent } from './coach-home/coach-home.component'; 
import { CoachProfileComponent } from './coach-profile/coach-profile.component'; 
import { CoachSeancesComponent } from './coach-seances/coach-seances.component'; 
import { CoachFeedbacksComponent } from './coach-feedbacks/coach-feedbacks.component';

const routes: Routes = [
  { path: 'home', loadComponent: () => import('./coach-home/coach-home.component').then(m => m.CoachHomeComponent) },
  { path: 'profile', loadComponent: () => import('./coach-profile/coach-profile.component').then(m => m.CoachProfileComponent) },
  { path: 'seances', loadComponent: () => import('./coach-seances/coach-seances.component').then(m => m.CoachSeancesComponent) },
  { path: 'feedbacks', loadComponent: () => import('./coach-feedbacks/coach-feedbacks.component').then(m => m.CoachFeedbacksComponent) },
  { path: '', pathMatch: 'full', redirectTo: 'home' }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class CoachRoutingModule { }
