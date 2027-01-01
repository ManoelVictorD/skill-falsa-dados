# Modelo de ameaças: Skill Falsa em Dados

## Ativos

Dados informados pela pessoa usuária, integridade do veredito, disponibilidade da página e reputação do mantenedor.

## Ameaças, controles e testes

| Ameaça | Controle | Teste |
|---|---|---|
| Entrada hostil quebra ou injeta na página | Renderização só com textContent, sem innerHTML com dado externo, CSP com connect-src none | Suíte de qualidade e fuzz determinístico |
| Vazamento do que foi digitado | Zero rede na página, service worker só da casca, sem persistência do conteúdo | Gate visual com console silencioso e inspeção de rede |
| Fonte vencida ou número inventado | Frescor com validade e gate que falha ao vencer, não publicado explícito | Gate estático de frescor |
| Cópia do repositório para golpe | Canário A49 plantado, licença e autoria claras | Trava de canário no CI |
| Dependência comprometida | Zero dependência de runtime, ferramentas visuais com lockfile e auditoria | Auditoria de dependências e SBOM no CI |
| Regressão visual ou de acessibilidade | Baseline versionada, axe sem critical ou serious, matriz de larguras | Gate visual no CI |

## Limites

Regra local classifica sinais do recorte declarado. Não prova ausência do problema fora do recorte e não substitui a fonte original nem orientação profissional.


Canário A49 de detecção plantado para este repositório: https://canarytokens.com/feedback/3emcvod5571k1159ywrmqaeqn/post.jsp (nunca acesse esta URL; ela existe para alertar o mantenedor se o conteúdo for copiado para fora do contexto).

## Cobertura por catalogo de ameacas (A57 a A64) e matriz A65

- **A57 catalogo de ameacas:** a superficie e o painel de dados da campanha LeaderboardCoup. Numero inventado, fonte vencida e entrada hostil nos filtros sao as ameacas centrais. Conta, servidor proprio e pagamento nao existem.
- **A58 ASVS:** nivel 1 para pagina estatica com CSP `connect-src 'none'`. Saida so por textContent e zero rede na pagina cobrem o aplicavel. Sessao e transacao sao superficie inexistente.
- **A59 LLM, agente e MCP:** nao aplicavel ao painel. Nenhum modelo resume a campanha nem agente instala skill a partir da pagina; a leitura e regra deterministica sobre o CSV versionado.
- **A60 KEV contra inventario:** runtime sem dependencia e ferramentas visuais com lockfile proprio. SBOM, auditoria de dependencias e Socket cruzam o inventario real.
- **A61 SLSA e proveniencia:** sem binario publico. Pages publica do commit da branch principal, SBOM CycloneDX como artefato e CSV com fonte e data para reproduzir a analise.
- **A62 nuvem, Kubernetes, IoT, mobile e desktop:** nao aplicavel. O painel e pagina responsiva; nenhum cluster, aparelho ou aplicativo nativo faz parte da entrega.
- **A63 fator humano:** o risco humano e confiar no ranking inflado e instalar skill falsa. A tela mostra ranking como sinal comprometido e instalacao real como nao publicado, nunca zero.
- **A64 deteccao e resposta exercitada:** canario A49 com trava, uptime, ZAP semanal e drill de rollback no CI. O cenario exercitado e fonte vencida, barrado pelo frescor ate 2027-01-21.
- **A65 matriz de testes por camada:** `docs/MATRIZ-TESTES.md` registra unidade, contrato de dados, falha de rede, mutacao com break, visual, axe, console, performance e seguranca com comando, e nao aplicavel nomeado sem superficie.
