import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';


import { CoachRoutingModule } from './coach-routing.module';
// 👉 Ici on importe les composants coach  générés
import { CoachHomeComponent } from './coach-home/coach-home.component'; 
import { CoachProfileComponent } from './coach-profile/coach-profile.component'; 
import { CoachSeancesComponent } from './coach-seances/coach-seances.component'; 
import { CoachFeedbacksComponent } from './coach-feedbacks/coach-feedbacks.component';

@NgModule({
  declarations: [ ],
  
  imports: [
   
    CommonModule,// 👉 Nécessaire pour directives de base (*ngIf, *ngFor…)
    CoachRoutingModule,// 👉 On relie le module de routing coach
    CoachHomeComponent, 
    CoachProfileComponent, 
    CoachSeancesComponent, 
    CoachFeedbacksComponent ,
    
  ]
})
export class CoachModule { }
