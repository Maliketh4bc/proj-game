import { Component, OnInit, inject } from '@angular/core';
import { FormsModule, NgForm } from '@angular/forms';
import { Game } from './models/game';
import { GameService } from './services/game.service';

@Component({
  selector: 'app-root',
  imports: [FormsModule],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent implements OnInit {
  private readonly gameService = inject(GameService);
  private readonly defaults = { title: '', genre: '', platform: '', price: 0, stock: 0 };

  games: Game[] = [];
  draft = { ...this.defaults };
  editingId: number | null = null;
  saving = false;
  loadError = '';
  saveError = '';

  searchId = '';
  genre = '';
  platform = '';

  get visibleGames(): Game[] {
    return this.games.filter(game =>
      (!this.searchId || game.id === Number(this.searchId)) &&
      (!this.genre || game.genre === this.genre) &&
      (!this.platform || game.platform === this.platform)
    );
  }

  get genres(): string[] {
    return [...new Set(['RPG', 'Action', 'Strategy', ...this.games.map(game => game.genre)])];
  }

  ngOnInit(): void {
    this.gameService.getGames().subscribe({
      next: games => this.games = games.map(game => ({ ...game, stock: game.stock ?? 0 })),
      error: () => this.loadError = 'No se pudo cargar el catálogo. Comprueba que JSON Server esté en marcha.'
    });
  }

  edit(game: Game, form: NgForm): void {
    const { id, ...values } = game;
    this.editingId = id;
    this.saveError = '';
    this.draft = values;
    form.resetForm(this.draft);
  }

  clear(form: NgForm): void {
    this.editingId = null;
    this.saveError = '';
    this.draft = { ...this.defaults };
    form.resetForm(this.draft);
  }

  save(form: NgForm): void {
    form.form.markAllAsTouched();
    if (form.invalid || this.saving) {
      return;
    }

    const values = { ...this.draft };
    const request = this.editingId === null
      ? this.gameService.createGame(values)
      : this.gameService.updateGame({ ...values, id: this.editingId });

    this.saving = true;
    this.saveError = '';
    request.subscribe({
      next: game => {
        this.games = this.editingId === null
          ? [...this.games, game]
          : this.games.map(item => item.id === game.id ? game : item);
        this.clear(form);
        this.saving = false;
      },
      error: () => {
        this.saveError = 'No se pudo guardar el videojuego. Comprueba la conexión e inténtalo de nuevo.';
        this.saving = false;
      }
    });
  }
}
