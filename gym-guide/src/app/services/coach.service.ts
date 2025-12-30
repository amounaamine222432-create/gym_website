import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface CoachMe {
  id: number;
  username: string;
  email: string;
  specialite: string;
  photo: string;
}

@Injectable({ providedIn: 'root' })
export class CoachService {
  constructor(private http: HttpClient) {}

  getCoachMe(): Observable<CoachMe> {
    return this.http.get<CoachMe>('/api/coach/me/');
  }
}
