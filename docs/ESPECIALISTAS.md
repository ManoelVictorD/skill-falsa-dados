# Especialistas do Skill Falsa em Dados

Vereditos de 2026-12-31, amarrados a arvore desta correcao e ao HEAD
que o CI conferir. Cada linha traz referencia, decisao e evidencia
especifica deste painel. Departamento sem superficie entra como nao
aplicavel nomeado, nunca pulado.

| ID | Departamento | Veredito | Referencia, decisao e evidencia |
|---|---|---|---|
| ESP-01 | Produto e requisitos | PASSA | Dor do ranking inflado da campanha LeaderboardCoup: cerca de 9.100 skills falsas, 3778 via surge.sh e 5327 via repositorios -kit, com painel para decidir sem confiar no ranking |
| ESP-02 | Arquitetura de software | PASSA | Nucleo puro em `src/lib/nucleo.js`, UI em `src/main.js`, CSV versionado em `data/campanha.csv` e reproducao em `analise/reproduzir.py` |
| ESP-03 | UX, UI e design system | PASSA | Dashboard nivel hard com abas, KPIs com variacao, filtros cruzando tabela, drill-down, ranking, distribuicao e estados carregando, vazio e erro |
| ESP-04 | Front-end | PASSA | Lint em 17 arquivos verde, typecheck do nucleo verde, zero innerHTML e 18 testes passando |
| ESP-05 | Back-end e API | N/A | Sem servidor nem API propria: superficie inexistente. O aplicavel de dados esta em ESP-06 com contrato executavel |
| ESP-06 | Dados e BI | PASSA | Contrato de dados em `scripts/contrato-dados.py` sobre forma, volume e dominio, soma 9105 contra cerca de 9100 divulgado declarada e instalacao real nao publicado |
| ESP-07 | Mobile | PASSA | Painel responsivo com baselines celular, tablet e desktop e matriz de 10 larguras no gate visual |
| ESP-08 | Desktop | N/A | Sem aplicativo desktop empacotado: superficie inexistente |
| ESP-09 | IoT e embarcado | N/A | Sem firmware nem hardware: superficie inexistente |
| ESP-10 | Cloud, DevOps e SRE | PASSA | GitHub Pages com custo zero, CI com ZAP, CodeQL, SBOM e drill de rollback, runbook proprio em `docs/RUNBOOK.md` |
| ESP-11 | Seguranca ofensiva | PASSA | Entrada hostil nos filtros, ranking como vetor e origem concentrada atacados em fuzz e testes do nucleo, sem executar skill nenhuma |
| ESP-12 | Seguranca defensiva e AppSec | PASSA | CSP `connect-src 'none'`, canario A49 com trava, actions pinadas por SHA com actions.lock e catalogo A57 a A64 no THREAT-MODEL |
| ESP-13 | Privacidade, LGPD e governanca de IA Aplicada | PASSA | Zero rede na pagina, nenhum dado digitado sai do navegador e nenhum modelo decide instalacao por ninguem |
| ESP-14 | QA e testes em todas as camadas | PASSA | 18 testes, coverage com threshold, mutacao dirigida com break 70, contrato de dados, falha de rede, visual, axe e console no CI |
| ESP-15 | Performance | PASSA | Budget em `scripts/perf-budget.mjs`, CSS de 5663 bytes e gate visual medindo o painel nas 10 larguras |
| ESP-16 | Acessibilidade | PASSA | Axe sem critical ou serious, alvo de 44px, foco visivel, `aria-busy` no carregando e cores forcadas com severidade por borda |
| ESP-17 | Codigo limpo e higiene | PASSA | Lint verde, sem travessao nem residuo de modelo provado em teste e nenhum monolito de UI |
| ESP-18 | Documentacao e DX | PASSA | README, DESIGN, METODOLOGIA, matriz A65, runbook, auditoria especializada e arsenal atualizado na mesma passada |
| ESP-19 | Release e supply chain | PASSA | Zero dependencia de runtime, ferramentas visuais com lockfile, SBOM CycloneDX e Dependabot com cooldown |
| ESP-20 | Observabilidade e incidente | PASSA | Uptime, canario A49, ZAP semanal, drill de rollback no CI e runbook com subida, saude, diagnostico, rollback e escalacao |
| ESP-21 | Dados, ML e IA Aplicada | N/A | Sem modelo, ML ou IA propria no painel: superficie inexistente. A analise e estatistica descritiva reproduzivel sobre fonte nomeada |

## Cadeia referência, decisão e evidência (arsenal aplicado)

Arsenal é para aplicar, não para colecionar (reforço de 2026-12-31). Referências estudadas em referencias-github-arsenal.md e na fila A108 da varredura de 2026-12-31:

| Referência estudada | Decisão que sustentou | Evidência no produto |
|---|---|---|
| d3/d3 | gramática de visualização sob medida para barras, ranking e série de marcos | painel BI em src/main.js |
| c3js/c3 (varredura 2026-12-31, A108) | gráfico declarativo comparável entre origens | distribuição e ranking do DASHBOARD |
| dbt-labs/dbt | linhagem e teste do dado: CSV versionado e reprodução com metodologia | data/campanha.csv, analise/reproduzir.py e aba de metodologia |

Referência pertinente sem aplicação reprova e corrige na mesma passada. Não aplicável só por superfície inexistente, nomeado na tabela quando for o caso.
