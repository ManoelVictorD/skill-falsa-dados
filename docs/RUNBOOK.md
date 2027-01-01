# Operacao do painel Skill Falsa em Dados

Quem mantem este painel cuida dos numeros da campanha LeaderboardCoup
e da pagina que os mostra. Nao ha servidor nosso nem busca de rede na
pagina: o dado mora em `data/campanha.csv`, versionado com fonte e
data, e a analise se reproduz com `python3 analise/reproduzir.py`. O
incidente tipico e numero que muda sem fonte, fonte vencida ou
ranking novo sendo lido como prova de seguranca.

## Subida de numero novo da campanha

1. Atualize `data/campanha.csv` e `src/lib/nucleo.js` juntos, com a
   mesma fonte e data. Numero que a fonte nao publica entra como nao
   publicado, nunca como zero para fechar a conta.
2. Rode `npm run contrato-dados` antes de qualquer outra coisa. O
   contrato reprova coluna, origem, canal, volume e soma fora do
   combinado; se a fonte mudou o total, o contrato muda na mesma
   revisao, com a diferenca declarada.
3. Rode `npm test`, `npm run mutation` e `python3 analise/reproduzir.py`
   e confira participacao e media por recipiente contra o painel:
   surge.sh 41,5 por cento e 114,5 por site, repositorios -kit 58,5
   por cento e 11,9 por repositorio nos numeros atuais.
4. O merge na branch principal publica pelo workflow de Pages.
   Abra o painel publico, filtre por surge.sh e confira a tabela.

## Saude dos dados e da pagina

Saude aqui e contrato integro, frescor dentro da validade ate
2027-01-21 e pagina respondendo no uptime. Os tres sinais que nao
podem inverter: soma das origens declarada contra o total divulgado,
instalacao real como nao publicado e ranking tratado como sinal
comprometido. Se o painel passar a exibir instalacao como zero ou
ranking como selo, e incidente grave com a pagina no ar.

## Diagnostico quando o numero nao bate

- Soma diferente do divulgado: confira se e arredondamento declarado
  do cerca de, como 9105 contra cerca de 9100, ou erro de digitacao
  no CSV. O contrato de dados separa os dois casos.
- Filtro vazio sem registro: estado vazio esperado quando a busca nao
  casa. Se filtro limpo tambem voltar vazio, o DASHBOARD de
  `src/lib/nucleo.js` perdeu linhas e a subida deve ser revertida.
- Fonte lenta ou fora do ar na conferencia: o verificador
  `python3 scripts/falha-rede-check.py` prova latencia, corte e
  timeout com retry limitado. Na conferencia real, fonte que nao
  responde vira aviso e frescor vencido, nunca numero velho como novo.
- Gate visual vermelho: baixe a captura, olhe a diferenca nas
  larguras e corrija a causa antes de trocar baseline.

## Rollback do painel e dos numeros

Rollback e republicar a versao anterior pelo fluxo de
`docs/ROLLBACK.md`, com drill exercitado no CI. Voltar a pagina volta
tambem o CSV daquela versao, entao numero e texto nunca ficam de
versoes diferentes. Nunca reescreva tag publicada: correcao de numero
sai em versao nova, citando a fonte que mudou.

## Escalacao quando a campanha volta

O mantenedor e o dono do repositorio. Nova onda de skills falsas ou
atualizacao da JFrog escala por issue de alerta com a fonte nova
anexada, e o frescor e renovado so depois de reconferir. Suspeita de
copia do painel vendendo instalacao segue o canal privado de
`SECURITY.md`. Quem decide instalar continua sendo a pessoa, com o
painel mostrando o risco, nao escondendo.
