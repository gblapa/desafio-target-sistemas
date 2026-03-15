import { Component } from '@angular/core';

@Component({
  selector: 'app-alert-banner',
  standalone: true,
  template: `
    <div class="container animate-fade-in">
      <div class="alert-card">
        <div class="alert-icon">💡</div>
        <div class="alert-content">
          <p><strong>Nota do Desenvolvedor:</strong> As respostas e explicações teóricas completas para as questões de 1 a 5 deste desafio estão detalhadas no arquivo <code>README.md</code> do projeto.</p>
        </div>
      </div>
    </div>
  `,
  styles: `
    .alert-card {
      background: white;
      border-left: 4px solid var(--primary);
      border-radius: var(--radius-md);
      padding: 20px 24px;
      display: flex;
      align-items: center;
      gap: 20px;
      box-shadow: var(--shadow-soft);
      margin-bottom: 2.5rem;
      border: 1px solid rgba(0,0,0,0.05);
      border-left-width: 6px;
    }
    .alert-icon {
      font-size: 1.5rem;
      background: rgba(229, 57, 53, 0.05);
      width: 48px;
      height: 48px;
      display: flex;
      align-items: center;
      justify-content: center;
      border-radius: 50%;
    }
    .alert-content p {
      margin: 0;
      color: var(--text-main);
      font-size: 0.95rem;
    }
    code {
      background: #f1f1f1;
      padding: 2px 6px;
      border-radius: 4px;
      font-family: 'Courier New', Courier, monospace;
      color: var(--primary);
      font-weight: 600;
    }
  `
})
export class AlertBannerComponent { }
