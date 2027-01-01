import { analisar, EXEMPLOS } from "../src/lib/nucleo.js";
// Mutacao dirigida: trocar risco por seguro precisa mudar o veredito,
// e cada campo do exemplo de risco, isolado, nao pode apagar todos os achados.
const risco=analisar(EXEMPLOS.risco),seguro=analisar(EXEMPLOS.seguro);
let mortos=0,total=0;
total++;if(risco.nota<seguro.nota)mortos++;
for(const achadoRisco of risco.achados){total++;
 if(!seguro.achados.some((a)=>a.codigo===achadoRisco.codigo))mortos++;}
for(const chave of Object.keys(EXEMPLOS.risco)){total++;
 const mutante={...EXEMPLOS.risco,[chave]:EXEMPLOS.seguro[chave]};
 const r=analisar(mutante);
 if(r.nota!==risco.nota||r.achados.length!==risco.achados.length)mortos++;}
const score=Math.round((mortos/total)*100);
// Break de mutacao (A83): piso medido em 2026-12-31 foi 5/7, score 71.
// Abaixo do break o workflow reprova; subir o break, nunca descer.
const thresholds = { high: 90, low: 71, break: 70 };
console.log("mutacao dirigida: "+mortos+"/"+total+" vereditos sensiveis a regra, score "+score+" (break "+thresholds.break+")");
if (score < thresholds.break) {
  console.error("REPROVADO: score de mutacao abaixo do break "+thresholds.break);
  process.exit(1);
}
