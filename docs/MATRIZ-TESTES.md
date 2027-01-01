# Matriz de testes

Unidade e tabela de decisão no núcleo, fuzz determinístico de entradas hostis, mutação dirigida dos vereditos, cobertura com limiar, lint e contrato de tipos, gate visual com axe, regressão e matriz de larguras, console silencioso, performance com orçamento, segredos, SAST, SBOM, CodeQL, Scorecard e drill de rollback no CI. Camadas sem superfície, como HIL fora do tipo IoT, ficam como não aplicável por superfície inexistente, nunca por improbabilidade.

## Camadas conferidas em 2026-12-31 (matriz A65)

| Camada | Ferramenta real, comando ou nao aplicavel |
|---|---|
| Unidade e decisao | `npm test`, 18 testes em `tests/nucleo.test.js`, `tests/ui.test.js` e `tests/qualidade.test.js` |
| Coverage com threshold | `npm run coverage`, linhas 90, branches 75, funcoes 90 sobre o nucleo |
| Mutacao com break | `npm run mutation`, mutacao dirigida 5/7 score 71, break 70 em `scripts/mutation.mjs`, workflow semanal e no CI |
| Contrato de dados A132 | `npm run contrato-dados`, forma, volume e dominio de `data/campanha.csv` reprovando alto |
| Falha de rede A132 | `npm run falha-rede`, latencia, corte e timeout simulados com retry limitado e degradacao visivel |
| Estados de UI A95 | Carregando com `aria-busy`, vazio com proxima acao e erro com recuperacao em `src/main.js`, provados em `tests/ui.test.js` |
| Cores forcadas | Bloco `@media (forced-colors: active)` em `src/styles.css`, severidade por borda dupla, tracejado e simples |
| Visual, axe, console e performance | Gate visual no CI com baselines e matriz de 10 larguras, axe, console silencioso e budget |
| Seguranca | CodeQL, Semgrep, Gitleaks, TruffleHog, ZAP, SBOM e Socket no CI |
| Frescor | Validade ate 2027-01-21 com gate que falha ao vencer e fonte com data |
| Firmware e HIL | Nao aplicavel: sem superficie de hardware neste produto |
