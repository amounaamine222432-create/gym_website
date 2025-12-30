import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ApiService } from '../../services/api.service';  // ✅ utilise ton service



@Component({
  standalone: true,
  selector: 'app-coach-profile',
  imports: [CommonModule, FormsModule],
  templateUrl: './coach-profile.component.html',
  styleUrls: ['./coach-profile.component.css']
})
export class CoachProfileComponent implements OnInit {

  profile: any = {
    id: null,
    username: '',
    first_name: '',
    last_name: '',
    email: '',
    specialite: '',
    experience: 0,
    photo: null
  };

  selectedPhoto: File | null = null;
  isSaving = false;
  isSaved = false;
  private autoSaveTimer: any = null;

  constructor(private api: ApiService,) {}

  ngOnInit(): void {
    this.api.getCoachProfile().subscribe({
      next: (res) => {
        this.profile = res;
        console.log("✅ Profil coach chargé depuis API :", res);
      },
      error: () => {
        // fallback localStorage si API échoue
        const user = localStorage.getItem('user');
        if (user) {
          this.profile = JSON.parse(user);
          console.warn("⚠ API échouée, profil chargé depuis localStorage :", this.profile);
        } else {
          alert("Impossible de charger le profil coach.");


        }
      }
    });
  }

  triggerAutoSave() {
    this.isSaved = false;
    this.isSaving = true;
    if (this.autoSaveTimer) clearTimeout(this.autoSaveTimer);
    this.autoSaveTimer = setTimeout(() => this.saveChanges(false), 1000);
  }

  onPhotoSelected(event: any) {
    this.selectedPhoto = event.target.files[0];
    this.saveChanges(false);
  }

  saveChanges(redirectAfter: boolean = false) {
    if (!this.profile) return;

    const formData = new FormData();
    formData.append("first_name", this.profile.first_name ?? '');
    formData.append("last_name", this.profile.last_name ?? '');
    formData.append("email", this.profile.email ?? '');
    formData.append("specialite", this.profile.specialite ?? '');
    formData.append("experience", String(this.profile.experience ?? 0));
    if (this.selectedPhoto) formData.append("photo", this.selectedPhoto);

    console.log("📤 Données envoyées :", [...formData.entries()]);

    this.api.updateCoachProfile(formData).subscribe({
      next: (res: any) => {
        this.isSaving = false;
        this.isSaved = true;
        console.log("✅ Réponse API :", res);

        if (res.photo_url) this.profile.photo = res.photo_url;

        // Mise à jour localStorage
        localStorage.setItem('user', JSON.stringify(this.profile));

        if (redirectAfter) {
          if (redirectAfter) alert("Profil coach mis à jour !");

        }

      },
      error: err => {
        this.isSaving = false;
        this.isSaved = false;
        console.error("❌ Erreur API :", err);
        alert("Erreur lors de la sauvegarde.");


      }
    });
  }
}
