import { Component } from '@angular/core';
import { CommonModule } from '@angular/common'; 
import { RouterModule } from '@angular/router';
import { CoachService, CoachMe } from '../../services/coach.service';
import { ActivatedRoute } from '@angular/router';
import { ViewportScroller } from '@angular/common';

@Component({
  selector: 'app-coach-home',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './coach-home.component.html',
  styleUrls: ['./coach-home.component.css']
})
export class CoachHomeComponent {
  user: any;
  photoUrl: string = ''; // ✅ nouvelle propriété
  showAllSessions: boolean = false; 

  // Liste des 12 séances de la semaine classées par ordre chronologique
  sessions = [
    { jour: 'Lundi', heure: '18:00', niveau: 'Avancée', statut: 'Confirmé' },
    { jour: 'Mardi', heure: '10:00', niveau: 'Intermédiaire', statut: 'Confirmé' },
    { jour: 'Mardi', heure: '14:00', niveau: 'Débutant', statut: 'Confirmé' },
    { jour: 'Mercredi', heure: '17:00', niveau: 'Débutant', statut: 'Confirmé' },
    { jour: 'Jeudi', heure: '09:00', niveau: 'Avancée', statut: 'Confirmé' },
    { jour: 'Jeudi', heure: '16:00', niveau: 'Standard', statut: 'Confirmé' },
    { jour: 'Vendredi', heure: '11:00', niveau: 'Débutant', statut: 'Confirmé' },
    { jour: 'Vendredi', heure: '18:30', niveau: 'Intermédiaire', statut: 'Confirmé' },
    { jour: 'Samedi', heure: '08:00', niveau: 'Standard', statut: 'Confirmé' },
    { jour: 'Samedi', heure: '10:30', niveau: 'Avancée', statut: 'Confirmé' },
    { jour: 'Dimanche', heure: '09:00', niveau: 'Débutant', statut: 'Confirmé' },
    { jour: 'Dimanche', heure: '15:00', niveau: 'Standard', statut: 'Confirmé' }
  ];

  constructor(private route: ActivatedRoute, private scroller: ViewportScroller) {
    const userData = localStorage.getItem("user");
    if (userData) {
      this.user = JSON.parse(userData);
      console.log("Coach chargé depuis localStorage :", this.user);
    }
  }
  ngOnInit() {
  this.route.fragment.subscribe(fragment => {
    if (fragment) {
      setTimeout(() => {
        this.scroller.scrollToAnchor(fragment);
      }, 100); // petit délai pour laisser le DOM se stabiliser
    }
  });
}



  /**
   * Alterne l'affichage entre les 2 premières séances 
   * et la totalité des 12 séances.
   */
  toggleSessions() {
    this.showAllSessions = !this.showAllSessions;
  }

  /**
   * Déconnexion de l'utilisateur et nettoyage du stockage local
   */
  logout() {
    localStorage.removeItem('access');
    localStorage.removeItem('refresh');
    localStorage.removeItem('user');
    localStorage.removeItem('role');
    localStorage.removeItem('user_status');
    window.location.href = '/login'; // Redirection native vers la page de login
  }
}