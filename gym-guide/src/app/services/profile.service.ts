import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface CoachProfile {
  id: number;
  first_name: string;
  last_name: string;
  age: number;
  sex: string;
  photo: string;
  user_id: number;
  is_profile_completed: boolean;
}

@Injectable({ providedIn: 'root' })
export class ProfileService {
  private apiUrl = 'http://localhost:8000/api_profile'; // ✅ correction ici

  constructor(private http: HttpClient) {}

  getProfileByUserId(userId: number): Observable<CoachProfile> {
    return this.http.get<CoachProfile>(`${this.apiUrl}/user/${userId}`);
  }
}
