import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common'; 
import { RouterModule } from '@angular/router';
import { ApiService } from '../../services/api.service';

@Component({
  selector: 'app-coach-feedbacks',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './coach-feedbacks.component.html',
  styleUrls: ['./coach-feedbacks.component.css']
})
export class CoachFeedbacksComponent implements OnInit {
  feedbacks: any[] = [];
  isLoading = true;
  errorMessage: string | null = null;
  averageRating = 0;
  totalFeedbacks = 0;

  constructor(private api: ApiService) {}

  ngOnInit(): void {
    const user = JSON.parse(localStorage.getItem('user') || '{}');
    const coachId = user.id; // ✅ ton objet contient bien "id"

    if (!coachId) {
      this.errorMessage = "❌ Impossible de trouver l'identifiant du coach.";
      this.isLoading = false;
      return;
    }

    this.api.getCoachFeedbacks(coachId).subscribe({
      next: (res) => {
        console.log("Réponse brute API :", res);       // ✅ debug
        console.log("Feedbacks reçus :", res.feedbacks);
        this.feedbacks = res?.feedbacks || [];
        this.averageRating = res?.average_rating || 0;
        this.totalFeedbacks = res?.total_feedbacks || 0;
        this.isLoading = false;
      },
      error: (err) => {
        console.error("Erreur API :", err);
        this.errorMessage = "❌ Erreur lors du chargement des feedbacks.";
        this.isLoading = false;
      }
    });
  }

  round(value: number): number {
    return Math.round(value);
  }

  logout(): void {
    localStorage.removeItem('access');
    localStorage.removeItem('refresh');
    localStorage.removeItem('user');
    localStorage.removeItem('role');
    localStorage.removeItem('user_status');
    window.location.href = '/login';
  }
}
