import { Component, signal } from '@angular/core';
import { ChallengeService } from '../../services/challenge';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-card-q2',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="card">
      <div class="card-header">
        <span class="q-badge">Questão 2</span>
        <h3>Sequências Lógicas</h3>
      </div>
      <p class="description">Descubra o próximo elemento de cada sequência lógica.</p>

      <ul class="sequence-list">
        <li *ngFor="let seq of sequences">
          <div class="seq-content">
            <span class="seq-label">{{ seq.id }})</span>
            <span class="seq-text">{{ seq.text }}</span>
            <span class="seq-next" *ngIf="revealed()[seq.id]">{{ revealed()[seq.id] }}</span>
            <span class="seq-placeholder" *ngIf="!revealed()[seq.id]">__</span>
          </div>
          <button class="btn-reveal" (click)="reveal(seq.id)" *ngIf="!revealed()[seq.id]">
            Revelar
          </button>
        </li>
      </ul>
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
    .description { color: var(--text-muted); font-size: 0.9rem; margin-bottom: 1rem; }
    
    .sequence-list {
      list-style: none;
      display: flex;
      flex-direction: column;
      gap: 12px;
    }
    
    li {
      display: flex;
      justify-content: space-between;
      align-items: center;
      padding: 8px 12px;
      background: #f9f9f9;
      border-radius: 8px;
      border: 1px solid rgba(0,0,0,0.02);
    }

    .seq-content {
      display: flex;
      align-items: center;
      gap: 8px;
      font-size: 0.9rem;
    }

    .seq-label { font-weight: 700; color: var(--text-muted); }
    .seq-text { color: var(--text-main); }
    .seq-next { 
      color: var(--primary); 
      font-weight: 800; 
      animation: fadeIn 0.3s ease;
      background: rgba(229, 57, 53, 0.1);
      padding: 2px 6px;
      border-radius: 4px;
    }
    .seq-placeholder { color: #ccc; }

    .btn-reveal {
      background: none;
      border: 1px solid var(--primary);
      color: var(--primary);
      font-size: 0.75rem;
      font-weight: 600;
      padding: 4px 10px;
      border-radius: 4px;
      cursor: pointer;
      transition: all 0.2s;
    }

    .btn-reveal:hover {
      background: var(--primary);
      color: white;
    }
  `
})
export class CardQ2Component {
  sequences = [
    { id: 'a', text: '1, 3, 5, 7,' },
    { id: 'b', text: '2, 4, 8, 16, 32, 64,' },
    { id: 'c', text: '0, 1, 4, 9, 16, 25, 36,' },
    { id: 'd', text: '4, 16, 36, 64,' },
    { id: 'e', text: '1, 1, 2, 3, 5, 8,' },
    { id: 'f', text: '2, 10, 12, 16, 17, 18, 19,' }
  ];

  revealed = signal<Record<string, string>>({});

  constructor(private challengeService: ChallengeService) { }

  reveal(id: string) {
    const next = this.challengeService.getNextInSequence(id);
    this.revealed.update(prev => ({ ...prev, [id]: next }));
  }
}
