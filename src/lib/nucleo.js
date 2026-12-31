
export const FONTE_CASO = {"fonte": "JFrog via InfraFort e Dinero, 21 e 22/12/2026; análise de mercado de 22/12/2026", "verificadoEm": "2026-12-31", "validadeDias": 21, "recorte": "A campanha LeaderboardCoup espalhou cerca de 9.100 skills falsas, sendo 3.778 em 33 sites surge.sh e 5.327 em 448 repositórios com sufixo -kit; a Vercel removeu as fontes surge.sh dos rankings em boletim de 21/12/2026 (JFrog via InfraFort e Dinero, 21 e 22/12/2026)."};
export function texto(v){return v===null||v===undefined?"":String(v).trim();}
export function numero(v){const n=Number(String(v??"").replace(",","."));return Number.isFinite(n)?n:0;}
export function tentarJson(s){try{const v=JSON.parse(s);return v&&typeof v==="object"?v:{};}catch{return {};}}
export function achado(codigo,severidade,titulo,detalhe,alvo){return {codigo,severidade,titulo,detalhe,alvo:texto(alvo)};}
export function resultado(achados,itens,roteiro){const desconto=achados.reduce((s,a)=>s+(a.severidade==="alta"?25:a.severidade==="media"?12:5),0);
 const nota=Math.max(0,100-desconto);
 const classificacao=nota>=85?"Caminho seguro com as conferências feitas":nota>=60?"Atenção: corrija os pontos antes de seguir":nota>=35?"Risco alto: não siga sem corrigir":"Pare: o desenho é o do problema descrito na fonte";
 const resumo=achados.length?achados.length+" ponto(s) para corrigir, nota "+nota+" de 100.":"Nenhum ponto de risco nas regras conferidas, nota "+nota+" de 100.";
 return {nota,classificacao,resumo,achados,itens,roteiro,erro:null};}
export function relatorioMarkdown(r,data){const linhas=["# Relatório Skill Falsa em Dados","","Data: "+(data||"sem data"),"Nota: "+r.nota+" de 100","Classificação: "+r.classificacao,"",r.resumo,"","## Itens conferidos"];
 for(const i of r.itens)linhas.push("- "+i.nome+": "+i.tipo);
 linhas.push("","## Achados");
 if(!r.achados.length)linhas.push("- Nenhum achado nas regras conferidas.");
 for(const a of r.achados)linhas.push("- "+a.codigo+" ("+a.severidade+") "+a.titulo+": "+a.detalhe+" Alvo: "+a.alvo);
 linhas.push("","## Roteiro");
 r.roteiro.forEach((p,i)=>linhas.push((i+1)+". "+p));
 linhas.push("","Fonte do caso: "+FONTE_CASO.fonte+". Ferramenta educativa e local, sem envio de dados.");
 return linhas.join("\n")+"\n";}


export const DASHBOARD={titulo:"Campanha LeaderboardCoup sob a lupa",unidade:"skills falsas reportadas",
 kpis:[{rotulo:"Skills falsas reportadas",valor:"cerca de 9.100",contexto:"total divulgado pela JFrog em 21/12/2026",variacao:"soma das origens: 9.105, diferença de arredondamento do cerca de"},
 {rotulo:"Via surge.sh",valor:"3.778",contexto:"em 33 sites",variacao:"41,5% da soma das origens"},
 {rotulo:"Via repositórios -kit",valor:"5.327",contexto:"em 448 repositórios",variacao:"58,5% da soma das origens"},
 {rotulo:"Instalações reais",valor:"não publicado",contexto:"ranking inflado não vira número inventado",variacao:"null na fonte consultada"}],
 linhas:[
 {origem:"surge.sh",canal:"hospedagem",skills:3778,recipientes:33,media:114.5,removido:"fontes removidas do ranking pela Vercel em 21/12/2026",fonte:"JFrog, 21/12/2026"},
 {origem:"repositorios -kit",canal:"repositorio",skills:5327,recipientes:448,media:11.9,removido:"não publicado na fonte consultada",fonte:"JFrog, 21/12/2026"}],
 serie:[{rotulo:"21/12 JFrog divulga",valor:9100},{rotulo:"21/12 Vercel remove surge.sh do ranking",valor:5327},{rotulo:"22/12 análise de mercado",valor:5327}],
 distribuicao:[{rotulo:"surge.sh",valor:3778},{rotulo:"repositórios -kit",valor:5327}],
 ranking:[{rotulo:"repositórios -kit",valor:5327},{rotulo:"surge.sh",valor:3778}],
 metodologia:"Recorte: somente os números publicados pela JFrog e repercutidos em 21 e 22/12/2026. Média por recipiente é divisão direta dos publicados. Instalação real, autor e taxa de infecção são não publicados e ficam null, nunca zero. A série mostra marcos datados de divulgação e remoção do ranking, não contagem diária inventada.",
 qualidade:"Frescor até 21/01/2027. Soma das origens 9.105 contra cerca de 9.100 do total: diferença declarada, não escondida."};
export function participacao(parte,total){return total>0?Math.round((parte/total)*1000)/10:0;}
export function analisar(entrada){const e=typeof entrada==="string"?tentarJson(entrada):(entrada||{});const achados=[];const itens=[];
 const total=9105;itens.push({nome:"Total das origens",tipo:String(total)},{nome:"Maior concentração",tipo:"repositórios -kit, 58,5%"},{nome:"Maior média por recipiente",tipo:"surge.sh, 114,5 por site"},{nome:"Instalações reais",tipo:"não publicado"});
 if(texto(e.instalar)==="sim")achados.push(achado("D01","alta","Ranking não prova segurança","Instalações infladas fizeram parte da campanha. Posição no ranking é justamente o sinal comprometido.","ranking"));
 if(texto(e.origem)==="surge.sh")achados.push(achado("D02","media","Hospedagem concentrada","3.778 skills em 33 sites: poucos recipientes, muita skill por site. Remover a fonte do ranking corta a vitrine.","surge.sh"));
 if(texto(e.origem)==="repositorios -kit")achados.push(achado("D03","media","Repositório pulverizado","5.327 skills em 448 repositórios: o risco mora na cauda longa de repositórios com sufixo -kit.","-kit"));
 if(texto(e.pergunta)==="o ranking prova seguranca")achados.push(achado("D04","alta","Não, o ranking foi o vetor","A campanha usou o ranking como distribuição. Confiança precisa vir de leitura do SKILL.md e dos scripts.","ranking"));
 achados.push(achado("D05","baixa","Instalação real não publicada","A fonte não publica quantas instalações reais houve. O painel mostra não publicado, nunca zero inventado.","instalacoes"));
 return resultado(achados,itens,["Trate ranking e instalação exibida como sinal comprometido até segunda ordem.","Audite skill instalada por leitura, sem executar script de instalação.","Bloqueie origem sem reputação e repositório com padrão -kit sem autor verificável.","Repita a análise quando a JFrog publicar atualização, com a mesma metodologia."]);}


export const EXEMPLOS={"risco": {"origem": "todas", "pergunta": "o ranking prova seguranca", "instalar": "sim"}, "seguro": {"origem": "todas", "pergunta": "onde o risco se concentra", "instalar": "nao"}};
