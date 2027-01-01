import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
const html = readFileSync("index.html", "utf8");
const main = readFileSync("src/main.js", "utf8");
const css = readFileSync("src/styles.css", "utf8");
test("pagina em pt-BR com titulo, CSP fechada e exemplos", () => {
  assert.match(html, /lang="pt-BR"/); assert.match(html, /Skill Falsa em Dados/);
  assert.match(html, /connect-src 'none'/);
  assert.match(html, /data-exemplo="risco"/); assert.match(html, /data-exemplo="seguro"/);
  assert.match(html, /id="painel" hidden/);
});
test("UI sem innerHTML e com estados", () => {
  assert.ok(!main.includes("innerHTML"));
  assert.match(main, /análise concluída/); assert.match(html, /Nenhuma análise ainda/);
});
test("identidade propria e alvos de toque", () => {
  assert.match(css, /--primary:#a3e635/);
  assert.match(css, /--alvo:44px/);
  assert.ok(!css.includes("#0A1628") && !css.includes("#00D4B8"));
});

test("estados carregando, vazio e erro reais na UI", () => {
  // carregando: aria-busy ligado antes da analise, sem layout shift
  assert.match(main, /mostrarCarregando/);
  assert.match(main, /dataset\.estado="carregando"/);
  assert.match(main, /aria-busy/);
  // vazio: convite com proxima acao antes da primeira analise
  assert.match(html, /id="vazio"/);
  assert.match(html, /Nenhuma análise ainda/);
  // erro: mensagem com recuperacao, nunca tela quebrada
  assert.match(main, /mostrarErro/);
  assert.match(main, /dataset\.estado="erro"/);
  assert.match(main, /tente de novo/);
});
