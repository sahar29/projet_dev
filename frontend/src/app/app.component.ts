// src/app/app.component.ts
import { Component } from '@angular/core';
import { RouterOutlet } from "@angular/router";

@Component({
  selector: 'app-root',
  template: `
    <h1>Stage Platform</h1>
    <nav>
      <a routerLink="/students">Étudiants</a> |
      <a routerLink="/offers">Offres</a> |
      <a routerLink="/recommendations">Recommandations</a>
    </nav>
    <router-outlet></router-outlet>`,
  imports: [RouterOutlet]
})
export class AppComponent {}
