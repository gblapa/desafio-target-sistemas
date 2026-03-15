import { Component, signal } from '@angular/core';
import { ChallengeService } from '../../services/challenge';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-card-q1',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="card">
      <div class="card-header">
        <span class="q-badge">Questão 1</span>
        <h3>Cálculo de Soma</h3>
      </div>
      <p class="description">Calcula a soma de uma sequência iterativa definida no algoritmo.</p>
      
      <div class="result-container" *ngIf="result() !== null">
        <span class="result-label">Resultado:</span>
        <span class="result-value animate-fade-in">{{ result() }}</span>
      </div>

      <button class="btn-primary" (click)="execute()">
        <span>🚀</span> Executar Algoritmo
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
    .result-container {
      background: #fdf2f2;
      border: 1px dashed var(--primary);
      padding: 16px;
      border-radius: var(--radius-md);
      margin-bottom: 1.5rem;
      display: flex;
      justify-content: center;
      align-items: center;
      gap: 12px;
    }
    .result-label { font-weight: 500; font-size: 0.9rem; }
    .result-value { font-size: 1.5rem; font-weight: 800; color: var(--primary); }
    .btn-primary { width: 100%; justify-content: center; }
  `
})
export class CardQ1Component {
  result = signal<number | null>(null);

  constructor(private challengeService: ChallengeService) { }

  execute() {
    this.result.set(this.challengeService.calculateSoma());
  }
}
