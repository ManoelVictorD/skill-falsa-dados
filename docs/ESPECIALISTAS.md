# Especialistas e arsenal

Práticas aplicadas do arsenal vigente: frescor com validade, canário A49, actions fixadas por SHA com actions.lock, design-lint com ratchet, gate visual com matriz de larguras, console silencioso, SBOM, SAST, segredos em histórico completo, drill de rollback e dependências com cooldown. Detalhe de nascimento em docs/AUDITORIA-NASCIMENTO.md.

## Cadeia referência, decisão e evidência (arsenal aplicado)

Arsenal é para aplicar, não para colecionar (reforço de 2026-12-31). Referências estudadas em referencias-github-arsenal.md e na fila A108 da varredura de 2026-12-31:

| Referência estudada | Decisão que sustentou | Evidência no produto |
|---|---|---|
| d3/d3 | gramática de visualização sob medida para barras, ranking e série de marcos | painel BI em src/main.js |
| c3js/c3 (varredura 2026-12-31, A108) | gráfico declarativo comparável entre origens | distribuição e ranking do DASHBOARD |
| dbt-labs/dbt | linhagem e teste do dado: CSV versionado e reprodução com metodologia | data/campanha.csv, analise/reproduzir.py e aba de metodologia |

Referência pertinente sem aplicação reprova e corrige na mesma passada. Não aplicável só por superfície inexistente, nomeado na tabela quando for o caso.
