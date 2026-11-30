"use strict";
/* Confere se os arquivos do app estão ligados direito entre si. */

const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");

const raiz = path.join(__dirname, "..");
const ler = (f) => fs.readFileSync(path.join(raiz, f), "utf8");
const scripts = [...ler("index.html").matchAll(/<script src="([^"]+)"/g)].map((m) => m[1]);

test("todo script do index.html existe", () => {
  assert.ok(scripts.length > 5);
  for (const s of scripts) assert.ok(fs.existsSync(path.join(raiz, s)), `arquivo não encontrado: ${s}`);
});

test("todo script do index.html está na lista offline do sw.js", () => {
  const sw = ler("sw.js");
  for (const s of scripts) assert.ok(sw.includes(`'./${s}'`) || sw.includes(`"./${s}"`), `acrescente './${s}' em SHELL no sw.js`);
});

test("nenhum nome é declarado duas vezes entre os scripts (isso trava o app inteiro)", () => {
  const onde = {};
  for (const s of scripts.filter((f) => f.startsWith("js/"))) {
    const t = ler(s);
    for (const m of t.matchAll(/^(?:const|let|class|function\*?|async function)\s+([A-Za-z_$][\w$]*)/gm)) (onde[m[1]] ||= []).push(s);
  }
  const rep = Object.entries(onde).filter(([, v]) => v.length > 1);
  assert.deepEqual(rep, [], "nomes repetidos: " + rep.map(([k, v]) => `${k} (${v.join(", ")})`).join("; "));
});

test("config.js vem antes dos arquivos que usam suas listas", () => {
  const i = scripts.indexOf("js/config.js");
  assert.ok(i >= 0 && i < scripts.indexOf("js/dados.js"));
  assert.equal(scripts[scripts.length - 1], "js/main.js", "main.js precisa ser o último script");
});
