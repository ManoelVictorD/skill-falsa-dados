# Skill Falsa em Dados

Dashboard completo e análise reproduzível da campanha de skills falsas: origem, hospedagem, repositórios, ranking inflado, qualidade e fontes.

![Captura da ferramenta no computador](public/screenshots/desktop-1440.png)

## O problema

A campanha LeaderboardCoup espalhou cerca de 9.100 skills falsas, sendo 3.778 em 33 sites surge.sh e 5.327 em 448 repositórios com sufixo -kit; a Vercel removeu as fontes surge.sh dos rankings em boletim de 21/12/2026 (JFrog via InfraFort e Dinero, 21 e 22/12/2026).

## Como usar

Abra a demonstração em https://manoelvictord.github.io/skill-falsa-dados/ ou rode localmente com qualquer servidor estático. Use um exemplo pronto, ajuste os campos e leia o veredito, os achados e o roteiro. Tudo roda localmente: sem conta, sem envio, sem senha e sem conexão de rede na página.

CLI: `node bin/skill-falsa-dados.mjs` lê JSON da entrada padrão ou de arquivo e devolve o veredito. Código de saída 2 quando a nota fica abaixo de 60.

## Recorte e fontes

Fonte do caso: JFrog via InfraFort e Dinero, 21 e 22/12/2026; análise de mercado de 22/12/2026. Verificado em 2026-12-31, com validade declarada no núcleo e gate de frescor que falha ao vencer. O que a fonte não publica aparece como não publicado, nunca como zero inventado. Ferramenta educativa: não substitui orientação profissional nem a conferência na fonte original.

## Desenvolvimento

`npm test` roda a suíte, `npm run coverage` mede cobertura com limiar, `npm run check` confere frescor e higiene, `npm run gate-visual` confere console, acessibilidade, regressão visual e matriz de larguras. Zero dependência de runtime.

## Licença

MIT. Projeto de portfólio de Manoel Victor Duarte.


Canário A49 de detecção plantado para este repositório: https://canarytokens.com/feedback/3emcvod5571k1159ywrmqaeqn/post.jsp (nunca acesse esta URL; ela existe para alertar o mantenedor se o conteúdo for copiado para fora do contexto).
