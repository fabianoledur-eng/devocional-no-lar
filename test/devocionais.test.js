"use strict";
/* Confere os 52 devocionais e o hinário: referências bíblicas válidas e cânticos existentes. */

const test = require("node:test");
const assert = require("node:assert/strict");
const core = require("../js/core.js");
const bib = require("../js/biblioteca.js");
const { HINARIO } = require("../js/hinario.js");
const { DEVOCIONAIS, BENCAOS } = require("../js/devocionais.js");

const ids = new Set([...bib.BUILTIN, ...HINARIO].map((s) => s.id));
const okRef = (r) => {
  const p = core.parseRef(r);
  return !!p && p.c >= 1 && (!p.v1 || p.v2 >= p.v1);
};
const refsDe = (txt) =>
  txt
    .split(";")
    .map((r) => r.trim().replace(/^j\s*:\s*/i, ""))
    .filter(Boolean);

test("hinário tem 81 cânticos com cifra e ids únicos", () => {
  assert.equal(HINARIO.length, 81);
  assert.equal(new Set(HINARIO.map((s) => s.id)).size, 81);
  for (const s of HINARIO) {
    assert.ok(core.parseCP(s.cp).length > 0, `${s.id} sem estrofes`);
    assert.ok(/\[[A-G]/.test(s.cp), `${s.id} sem acordes`);
    assert.ok(bib.CATS.includes(s.cat), `${s.id}: categoria ${s.cat} não existe em CATS`);
  }
});

test("hinário não repete ids da biblioteca original", () => {
  const antigos = new Set(bib.BUILTIN.map((s) => s.id));
  for (const s of HINARIO) assert.ok(!antigos.has(s.id), s.id);
});

test("são 52 devocionais, numerados de 1 a 52", () => {
  assert.equal(DEVOCIONAIS.length, 52);
  DEVOCIONAIS.forEach((d, i) => assert.equal(d.n, i + 1));
});

test("todo devocional tem os campos do culto", () => {
  for (const d of DEVOCIONAIS) {
    for (const k of ["titulo", "q", "pergunta", "resposta", "simples", "chamada", "leitura", "versiculo", "desafio"])
      assert.ok(d[k], `semana ${d.n}: falta ${k}`);
    assert.ok(d.pontos.length >= 2, `semana ${d.n}: poucos pontos`);
    for (const [t, tp] of d.pontos) assert.ok(t && tp.length >= 3, `semana ${d.n}: ponto incompleto`);
    assert.ok(d.conversa.length >= 3 && d.oracao.length >= 3, `semana ${d.n}: aplicação incompleta`);
  }
});

test("todas as referências bíblicas são reconhecidas", () => {
  for (const d of DEVOCIONAIS) {
    for (const r of [d.chamada, d.leitura, d.versiculo]) assert.ok(okRef(r), `semana ${d.n}: “${r}”`);
    for (const [, , refs] of d.pontos) for (const r of refsDe(refs)) assert.ok(okRef(r), `semana ${d.n}: “${r}”`);
  }
  for (const r of BENCAOS) assert.ok(okRef(r), r);
});

test("todos os cânticos dos devocionais existem", () => {
  for (const d of DEVOCIONAIS) for (const id of d.canticos) assert.ok(ids.has(id), `semana ${d.n}: cântico ${id}`);
});
