import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ApiService } from '../../services/api.service';

@Component({
  standalone: true,
  selector: 'app-coach-seances',
  imports: [CommonModule],
  templateUrl: './coach-seances.component.html',
  styleUrls: ['./coach-seances.component.css']
})
export class CoachSeancesComponent implements OnInit {
  seances: any[] = [];
  isLoading = true;
  errorMessage: string | null = null;

  constructor(private api: ApiService) {}

  ngOnInit(): void {
    const coach = JSON.parse(localStorage.getItem('user') || '{}');
    const coachId = coach.id;

    if (!coachId) {
      this.errorMessage = "❌ Impossible de trouver l'identifiant du coach.";
      this.isLoading = false;
      return;
    }

    this.api.getCoachSeances(coachId).subscribe({
      next: (res) => {
        this.seances = res;
        this.isLoading = false;
        console.log("✅ Séances chargées :", res);
      },
      error: (err) => {
        this.errorMessage = "❌ Erreur lors du chargement des séances.";
        this.isLoading = false;
        console.error("❌ Erreur chargement séances :", err);
      }
    });
  }

  // ✅ Nouvelle méthode pour annuler une séance
  annulerSeance(seanceId: number): void {
    if (!confirm("Voulez-vous vraiment annuler cette séance ?")) {
      return;
    }

    this.api.cancelSeance(seanceId).subscribe({
      next: () => {
        // Met à jour la liste en changeant le statut de la séance
        this.seances = this.seances.map(s =>
          s.id === seanceId ? { ...s, statut: 'Annulée' } : s
        );
        console.log("✅ Séance annulée :", seanceId);
      },
      error: (err) => {
        console.error("❌ Erreur annulation séance :", err);
        this.errorMessage = "Impossible d'annuler la séance.";
      }
    });
  }
}
