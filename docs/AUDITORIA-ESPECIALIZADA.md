# Auditoria especializada do Skill Falsa em Dados

Revisao de 2026-12-31 sobre a arvore que sobe nesta correcao. Cada
auditor registra veredito com evidencia conferida nesta passada:
comando rodado, arquivo lido ou numero medido no painel e no CSV.

| Auditor | Veredito | Evidencia |
|---|---|---|
| AUD-01 Design e personalidade | PASSA | Identidade de painel de investigacao em `docs/DESIGN.md`, tokens em `src/styles.css` (5663 bytes conferidos, primario `#a3e635`), abas Visao geral, Comparativo, Detalhe e Metodologia e diferenciacao de BI da campanha, nao dashboard generico |
| AUD-02 Layout visual | PASSA | Baselines desktop, tablet e celular mais matriz de 10 larguras versionadas em `tests/visual/`, screenshot no gate visual do CI e rubrica de overflow zero e corte zero |
| AUD-03 UX e navegacao | PASSA | Percurso filtrar por busca e segmentacao, ordenar tabela, abrir detalhe e exportar CSV exercitado na UI; estados carregando com `aria-busy`, vazio de filtro sem registro e erro com recuperacao em `src/main.js`, foco visivel e alvo de 44px |
| AUD-04 Acessibilidade e performance | PASSA | Axe no gate visual sem critical ou serious, contraste conferido, budget em `scripts/perf-budget.mjs` e cores forcadas novas com severidade por borda em `src/styles.css` |
| AUD-05 Front-end e codigo | PASSA | Lint verde em 17 arquivos JavaScript, typecheck do nucleo verde, zero innerHTML em `src/main.js`, 18 testes passando nesta passada e console silencioso no CI |
| AUD-06 Back-end, dados e seguranca | PASSA | Contrato de dados executavel em `scripts/contrato-dados.py` validando forma, volume e dominio de `data/campanha.csv` (2 origens, soma 9105, fonte JFrog com data), analise reproduzivel em `analise/reproduzir.py` e validacao no servidor nao se aplica sem servidor, com CSP `connect-src 'none'` na pagina |
| AUD-07 Full-stack, contratos e integracao | PASSA | Ponta a ponta do dado: CSV versionado alimenta `analise/reproduzir.py` e o DASHBOARD de `src/lib/nucleo.js` com os mesmos 3778 e 5327, contrato executavel no CI e exportacao CSV da tabela filtrada conferida |
| AUD-08 Arsenal aplicado | PASSA | Cadeia referencia, decisao e evidencia em `docs/ESPECIALISTAS.md`: d3/d3 para gramatica de visualizacao, c3js/c3 para grafico declarativo comparavel e dbt-labs/dbt para linhagem e teste do dado |
| AUD-09 Cetico independente | PASSA | Refutacao tentada nesta passada: mutacao dirigida 5/7 score 71 acima do break 70 novo, injecao de falha de rede com latencia, corte e timeout aprovada, contrato de dados reprovando forma e dominio fora do combinado e frescor valido ate 2027-01-21 |
