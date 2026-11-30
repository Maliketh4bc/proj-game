import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Game } from '../models/game';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class GameService {

  private http = inject(HttpClient);

  private apiUrl = 'http://localhost:3000/games';

  getGames(): Observable<Game[]> {
    return this.http.get<Game[]>(this.apiUrl);
  }

  getGamebyId(id: number): Observable<Game> {
    return this.http.get<Game>(`${ this.apiUrl}/${id}`);
  }

  getGamebyGenre(genre: string): Observable<Game[]> {
    return this.http.get<Game[]>(this.apiUrl, { params: { genre } });
  }

  getGamebyPlatform(platform: string): Observable<Game[]> {
    return this.http.get<Game[]>(this.apiUrl, { params: { platform } });
  }

  createGame(game: Omit<Game, 'id'>): Observable<Game> {
    return this.http.post<Game>(this.apiUrl, game);
  }

  updateGame(game: Game): Observable<Game> {
    return this.http.put<Game>(`${this.apiUrl}/${game.id}`, game);
  }
}
