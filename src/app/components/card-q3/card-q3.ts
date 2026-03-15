import { Component, signal } from '@angular/core';
import { ChallengeService } from '../../services/challenge';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-card-q3',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="card">
      <div class="card-header">
        <span class="q-badge">Questão 3</span>
        <h3>Faturamento Diário</h3>
      </div>
      <p class="description">Análise de métricas baseadas no faturamento mensal da distribuidora.</p>

      <div class="metrics-grid" *ngIf="metrics()">
        <div class="metric-item">
          <span class="m-label">Menor Valor</span>
          <span class="m-value">{{ metrics()?.min | currency:'BRL' }}</span>
        </div>
        <div class="metric-item">
          <span class="m-label">Maior Valor</span>
          <span class="m-value">{{ metrics()?.max | currency:'BRL' }}</span>
        </div>
        <div class="metric-item highlight">
          <span class="m-label">Dias > Média</span>
          <span class="m-value">{{ metrics()?.daysAboveAvg }}</span>
        </div>
      </div>

      <button class="btn-primary" (click)="process()" *ngIf="!metrics()">
        <span>📊</span> Processar Dados
      </button>
    </div>
  `,
  styles: `
    .card-header {
      display: flex;
      align-items: center;
      gap: 12px;
      margin-bottom: 1rem;
    }
    .q-badge {
      background: #eee;
      padding: 4px 8px;
      border-radius: 4px;
      font-size: 0.7rem;
      font-weight: 700;
      color: var(--text-muted);
    }
    h3 { margin: 0; font-size: 1.1rem; }
    .description { color: var(--text-muted); font-size: 0.9rem; margin-bottom: 1.5rem; }
    
    .metrics-grid {
      display: grid;
      grid-template-columns: repeat(2, 1fr);
      gap: 12px;
      margin-bottom: 1rem;
      animation: fadeIn 0.4s ease;
    }

    .metric-item {
      background: #f8f9fa;
      padding: 12px;
      border-radius: 8px;
      display: flex;
      flex-direction: column;
      border: 1px solid rgba(0,0,0,0.03);
    }

    .metric-item.highlight {
      grid-column: span 2;
      background: rgba(229, 57, 53, 0.05);
      border-color: rgba(229, 57, 53, 0.1);
      flex-direction: row;
      justify-content: space-between;
      align-items: center;
    }

    .m-label { font-size: 0.7rem; color: var(--text-muted); font-weight: 600; text-transform: uppercase; }
    .m-value { font-size: 1rem; font-weight: 700; color: var(--text-main); }
    .metric-item.highlight .m-value { color: var(--primary); font-size: 1.25rem; }

    .btn-primary { width: 100%; justify-content: center; }
  `
})
export class CardQ3Component {
  metrics = signal<any>(null);

  constructor(private challengeService: ChallengeService) { }

  process() {
    this.metrics.set(this.challengeService.getRevenueData());
  }
}
