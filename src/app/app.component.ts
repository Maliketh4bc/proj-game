import { Component, OnInit, inject } from '@angular/core';
import { FormControl, FormGroup, FormGroupDirective, ReactiveFormsModule, Validators } from '@angular/forms';
import { Game } from './models/game';
import { GameService } from './services/game.service';

@Component({
  selector: 'app-root',
  imports: [ReactiveFormsModule],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent implements OnInit {
  private readonly gameService = inject(GameService);
  readonly gameForm = new FormGroup({
    title: new FormControl('', { nonNullable: true, validators: [Validators.required, Validators.minLength(3)] }),
    genre: new FormControl('', { nonNullable: true, validators: Validators.required }),
    platform: new FormControl('', { nonNullable: true, validators: Validators.required }),
    price: new FormControl(0, { nonNullable: true, validators: [Validators.required, Validators.min(0.01)] }),
    stock: new FormControl(0, {
      nonNullable: true,
      validators: [Validators.required, Validators.min(0), Validators.pattern(/^\d+$/)]
    })
  });

  games: Game[] = [];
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

  edit(game: Game, form: FormGroupDirective): void {
    const { id, ...values } = game;
    this.editingId = id;
    this.saveError = '';
    form.resetForm();
    this.gameForm.patchValue(values);
  }

  clear(form: FormGroupDirective): void {
    this.editingId = null;
    this.saveError = '';
    form.resetForm();
  }

  save(form: FormGroupDirective): void {
    this.gameForm.markAllAsTouched();
    if (this.gameForm.invalid || this.saving) {
      return;
    }

    const values = this.gameForm.getRawValue();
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
