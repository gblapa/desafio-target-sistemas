import { Component } from '@angular/core';

@Component({
  selector: 'app-header',
  standalone: true,
  template: `
    <header class="header glass">
      <div class="container header-content">
        <div class="logo">
          <span class="logo-icon">🎯</span>
          <h1 class="logo-text">Target<span>Sistemas</span></h1>
        </div>
        <nav class="nav">
          <span class="badge">Desafio Front-end</span>
        </nav>
      </div>
    </header>
  `,
  styles: `
    .header {
      padding: 1rem 0;
      position: sticky;
      top: 0;
      z-index: 1000;
      margin-bottom: 2rem;
    }
    .header-content {
      display: flex;
      justify-content: space-between;
      align-items: center;
    }
    .logo {
      display: flex;
      align-items: center;
      gap: 12px;
    }
    .logo-icon {
      font-size: 1.5rem;
    }
    .logo-text {
      font-size: 1.25rem;
      font-weight: 700;
      color: var(--text-main);
      margin: 0;
    }
    .logo-text span {
      color: var(--primary);
    }
    .badge {
      background: rgba(229, 57, 53, 0.1);
      color: var(--primary);
      padding: 6px 12px;
      border-radius: 20px;
      font-size: 0.75rem;
      font-weight: 600;
      border: 1px solid rgba(229, 57, 53, 0.2);
    }
  `
})
export class HeaderComponent { }
