import { Injectable, inject, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from 'src/environments/environment';
import { ItemMatch } from '../interfaces/match.interface';
import type { FootballResponse } from '../interfaces/football.interfaces';
import { MatchMapper } from '../mapper/match.mapper';

@Injectable({ providedIn: 'root' })
export class MatchService {
  private http = inject(HttpClient);

  matchesToday = signal<ItemMatch[]>([]);

  constructor() {
    this.loadDayMatches();
  }

  loadDayMatches() {
    this.http
      .get<FootballResponse>(`/api/matches`, {
        headers: {
          'X-Auth-Token': environment.apiToken,
        },
      })
      .subscribe((response) => {
        const matches = MatchMapper.mapMatchItemsToArray(response.matches);

        this.matchesToday.set(matches);
      });
  }
}
