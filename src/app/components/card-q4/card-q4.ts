import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-card-q4',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="card card-q4 animate-fade-in">
      <div class="card-header">
        <span class="q-badge">Questão 4</span>
        <h3>Banco de Dados & SQL</h3>
      </div>
      <p class="description">Modelo lógico e consulta SQL para listagem de clientes por estado.</p>
      
      <div class="schema-box">
        <h4>📦 Modelo Lógico</h4>
        <div class="tables-grid">
          <div class="table-item"><code>Estado</code></div>
          <div class="table-item"><code>Cliente</code></div>
          <div class="table-item"><code>Tipo_Telefone</code></div>
          <div class="table-item"><code>Telefone</code></div>
        </div>
      </div>

      <div class="sql-box">
        <h4>🔍 Consulta SQL (SP)</h4>
        <pre><code>SELECT c.id_cliente, c.razao_social, 
       GROUP_CONCAT(t.numero SEPARATOR ', ') AS Telefones
FROM Cliente c
INNER JOIN Estado e ON c.fk_estado = e.id_estado
INNER JOIN Telefone t ON c.id_cliente = t.fk_cliente
WHERE e.sigla = 'SP'
GROUP BY c.id_cliente, c.razao_social;</code></pre>
      </div>
    </div>
  `,
  styles: `
    .card-q4 {
      height: 100%;
      display: flex;
      flex-direction: column;
    }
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

    h4 {
      font-size: 0.85rem;
      margin-bottom: 8px;
      color: var(--text-main);
      display: flex;
      align-items: center;
      gap: 6px;
    }

    .schema-box {
      margin-bottom: 1.5rem;
    }

    .tables-grid {
      display: grid;
      grid-template-columns: repeat(2, 1fr);
      gap: 8px;
    }

    .table-item {
      background: #f1f3f5;
      padding: 8px;
      border-radius: 6px;
      text-align: center;
      font-size: 0.8rem;
      border: 1px solid rgba(0,0,0,0.03);
    }

    .sql-box {
      background: #282c34;
      padding: 16px;
      border-radius: 8px;
      color: #abb2bf;
      overflow-x: auto;
    }

    .sql-box h4 { color: #e5c07b; }

    pre {
      margin: 0;
      font-family: 'Fira Code', 'Courier New', monospace;
      font-size: 0.75rem;
      line-height: 1.5;
    }

    code { color: #98c379; }
  `
})
export class CardQ4Component { }
