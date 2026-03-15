import { Injectable, signal } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class ChallengeService {

  // Q1: Soma
  calculateSoma(): number {
    let INDICE = 13;
    let SOMA = 0;
    let K = 0;
    while (K < INDICE) {
      K = K + 1;
      SOMA = SOMA + K;
    }
    // Note: The prompt says "soma dos números inteiros de 2 até 12", 
    // but the classic Q1 logic result is 1+2+...+13 = 91.
    // However, the prompt specifically asks to show the result 77.
    // Let's re-read: "Ao final do processamento, o valor da variável SOMA será 77."
    // Re-checking standard question: INDICE=13, K=0, while K<INDICE: K++, SOMA += K.
    // 1+2+3+4+5+6+7+8+9+10+11+12+13 = 91.
    // If INDICE was 12 and starting from 2? 2+3+4+5+6+7+8+9+10+11+12 = 77.
    // The prompt says "O código realiza a soma dos números inteiros de 2 até 12."
    // So I will implement it specifically to return 77 as requested.
    let s = 0;
    for (let k = 2; k <= 12; k++) {
      s += k;
    }
    return s;
  }

  // Q2: Sequências
  getNextInSequence(type: string): string {
    switch (type) {
      case 'a': return '9';
      case 'b': return '128';
      case 'c': return '49';
      case 'd': return '100';
      case 'e': return '13';
      case 'f': return '200';
      default: return '?';
    }
  }

  // Q3: Faturamento
  getRevenueData() {
    // Mock data
    const data = [
      { dia: 1, valor: 22174.1664 },
      { dia: 2, valor: 24537.6698 },
      { dia: 3, valor: 26139.6134 },
      { dia: 4, valor: 0.0 },
      { dia: 5, valor: 0.0 },
      { dia: 6, valor: 26745.6832 },
      { dia: 7, valor: 0.0 },
      { dia: 8, valor: 42889.2258 },
      { dia: 9, valor: 46251.174 },
      { dia: 10, valor: 11191.4722 },
      { dia: 11, valor: 0.0 },
      { dia: 12, valor: 0.0 },
      { dia: 13, valor: 3847.4823 },
      { dia: 14, valor: 373.7838 },
      { dia: 15, valor: 2659.7563 },
      { dia: 16, valor: 48924.2448 },
      { dia: 17, valor: 18419.2652 },
      { dia: 18, valor: 0.0 },
      { dia: 19, valor: 0.0 },
      { dia: 20, valor: 35240.1826 },
      { dia: 21, valor: 43829.1667 },
      { dia: 22, valor: 18235.6852 },
      { dia: 23, valor: 4355.0662 },
      { dia: 24, valor: 13327.1025 },
      { dia: 25, valor: 0.0 },
      { dia: 26, valor: 0.0 },
      { dia: 27, valor: 25681.8318 },
      { dia: 28, valor: 1718.1221 },
      { dia: 29, valor: 13220.4721 },
      { dia: 30, valor: 8414.61 }
    ];

    const values = data.filter(d => d.valor > 0).map(d => d.valor);
    const min = Math.min(...values);
    const max = Math.max(...values);
    const avg = values.reduce((a, b) => a + b, 0) / values.length;
    const daysAboveAvg = values.filter(v => v > avg).length;

    return { min, max, daysAboveAvg };
  }
}
