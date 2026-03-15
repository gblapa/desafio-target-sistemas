import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-card-q5',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="card">
      <div class="card-header">
        <span class="q-badge">Questão 5</span>
        <h3>Simulador de Cruzamento</h3>
      </div>
      <p class="description">
        <strong>Contexto:</strong> Ribeirão Preto ↔ Barretos (125km).<br>
        Carro (90km/h) com 3 pedágios (+5 min cada) vs Caminhão (80km/h).
      </p>

      <div class="road-container">
        <div class="road">
          <div class="line"></div>
          <div class="vehicle car" [class.moving]="animating()">🚗</div>
          <div class="vehicle truck" [class.moving]="animating()">🚛</div>
        </div>
      </div>

      <div class="success-msg animate-fade-in" *ngIf="showResult()">
        ✅ Eles se cruzaram! A distância até Ribeirão Preto é exatamente a mesma para os dois.
      </div>

      <button class="btn-primary" (click)="start()" [disabled]="animating()">
        <span>🚗</span> Iniciar Simulação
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

    .road-container {
      background: #333;
      height: 80px;
      border-radius: 8px;
      margin-bottom: 1.5rem;
      overflow: hidden;
      position: relative;
      display: flex;
      align-items: center;
    }

    .road {
      width: 100%;
      height: 100%;
      position: relative;
    }

    .line {
      position: absolute;
      top: 50%;
      width: 100%;
      height: 2px;
      border-top: 2px dashed rgba(255,255,255,0.3);
      transform: translateY(-50%);
    }

    .vehicle {
      position: absolute;
      font-size: 2rem;
      top: 50%;
      transform: translateY(-50%);
      transition: all 3s linear;
    }

    .car { left: 10px; }
    .truck { right: 10px; }

    .car.moving { left: calc(50% - 20px); }
    .truck.moving { right: calc(50% - 20px); }

    .success-msg {
      background: #e8f5e9;
      color: #2e7d32;
      padding: 12px;
      border-radius: 8px;
      font-size: 0.85rem;
      margin-bottom: 1.5rem;
      border: 1px solid #c8e6c9;
      font-weight: 500;
    }

    .btn-primary { width: 100%; justify-content: center; }
  `
})
export class CardQ5Component {
  animating = signal(false);
  showResult = signal(false);

  start() {
    this.animating.set(true);
    this.showResult.set(false);

    setTimeout(() => {
      this.showResult.set(true);
      this.animating.set(false);
    }, 3200);
  }
}
