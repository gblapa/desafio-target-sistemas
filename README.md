# Desafio Técnico - Target Sistemas (Angular Edition)

Este repositório contém as soluções para o desafio técnico. Para tornar a avaliação mais dinâmica, construí uma Single Page Application (SPA) interativa em Angular. 

## 📝 Respostas Teóricas

### Questão 1: Variável SOMA
Ao final do processamento, o valor da variável SOMA será **77**. O código realiza a soma dos números inteiros de 2 até 12.

### Questão 2: Lógica da Sequência
*   **a) 1, 3, 5, 7, 9** (Lógica: Sequência de números ímpares).
*   **b) 2, 4, 8, 16, 32, 64, 128** (Lógica: Cada número é o dobro do anterior ou potências de 2: $2^n$).
*   **c) 0, 1, 4, 9, 16, 25, 36, 49** (Lógica: Sequência de quadrados perfeitos: $0^2, 1^2, 2^2, 3^2, 4^2, 5^2, 6^2, 7^2$).
*   **d) 4, 16, 36, 64, 100** (Lógica: Quadrados de números pares: $2^2, 4^2, 6^2, 8^2, 10^2$).
*   **e) 1, 1, 2, 3, 5, 8, 13** (Lógica: Sequência de Fibonacci, onde cada número é a soma dos dois anteriores).
*   **f) 2, 10, 12, 16, 17, 18, 19, 200** (Lógica: Números que começam com a letra **D**: Dois, Dez, Doze, Dezesseis, Dezessete, Dezoito, Dezenove, **Duzentos**).

### Questão 3: Faturamento Diário
O algoritmo percorre o vetor ignorando dias sem faturamento. Ele calcula o menor valor, o maior valor e o número de dias superiores à média anual. Utilizou-se complexidade O(n) para máxima performance. A demonstração prática está na interface do projeto.

### Questão 4: Banco de Dados
**Modelo Lógico (Tabelas e Relacionamentos):**
* `Estado` (`id_estado` [PK], `sigla`, `nome`)
* `Cliente` (`id_cliente` [PK], `razao_social`, `fk_estado` [FK])
* `Tipo_Telefone` (`id_tipo` [PK], `descricao`)
* `Telefone` (`id_telefone` [PK], `numero`, `fk_cliente` [FK], `fk_tipo` [FK])

**Busca SQL:**
SELECT c.id_cliente, c.razao_social, GROUP_CONCAT(t.numero SEPARATOR ', ') AS Telefones
FROM Cliente c
INNER JOIN Estado e ON c.fk_estado = e.id_estado
INNER JOIN Telefone t ON c.id_cliente = t.fk_cliente
WHERE e.sigla = 'SP'
GROUP BY c.id_cliente, c.razao_social;

### Questão 5: Cruzamento de Veículos na Rodovia
**Resposta:** No momento do cruzamento, **ambos estarão à mesma distância da cidade de Ribeirão Preto.**

**Explicação Lógica:**
No exato instante em que o carro e o caminhão se cruzam na rodovia, eles passam pelo mesmo ponto geográfico. Portanto, independente da velocidade, dos pedágios ou das cidades de origem, a distância desse ponto de encontro até Ribeirão Preto é, por definição, idêntica para os dois veículos.

**Fundamentação Matemática (Passo a Passo):**
1.  **Definição do Referencial:** Consideramos Ribeirão Preto como o ponto $0$ e Barretos como o ponto $125$ km.
2.  **Velocidade Média do Carro com Pedágios:** 
    * O carro viaja a $90$ km/h. Sem pedágios, levaria $1.38$h ($125/90$).
    * Ao adicionar 15 minutos ($0.25$h) de pedágios, o tempo total seria $1.63$h.
    * Sua velocidade média real cai para aproximadamente $76.6$ km/h ($125 / 1.63$).
3.  **Velocidade do Caminhão:** Mantém-se constante a $80$ km/h vindo da direção oposta.
4.  **O Encontro:** O ponto de encontro $X$ pode ser calculado pela equação de movimento, mas o resultado final é invariável: no instante $t_{encontro}$, a posição $S_{carro} = S_{caminhão}$. Como a pergunta pede a distância em relação a Ribeirão Preto (o ponto de origem do carro), essa distância é igual para ambos.
