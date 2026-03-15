import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';

import { HeaderComponent } from './layout/header/header';
import { AlertBannerComponent } from './components/alert-banner/alert-banner';
import { DashboardComponent } from './components/dashboard/dashboard';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [HeaderComponent, AlertBannerComponent, DashboardComponent],
  template: `
    <app-header></app-header>
    <main>
      <app-alert-banner></app-alert-banner>
      <app-dashboard></app-dashboard>
    </main>
    <footer class="footer">
      <div class="container">
        <p>&copy; 2026 Desafio Target Sistemas | Desenvolvido com Angular moderno</p>
      </div>
    </footer>
  `,
  styles: `
    main {
      min-height: calc(100vh - 200px);
      padding-bottom: 4rem;
    }
    .footer {
      padding: 2rem 0;
      text-align: center;
      color: var(--text-muted);
      font-size: 0.875rem;
      border-top: 1px solid rgba(0,0,0,0.05);
    }
  `
})
export class AppComponent { }
