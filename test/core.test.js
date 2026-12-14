"use strict";

const test = require("node:test");
const assert = require("node:assert/strict");
const core = require("../js/core.js");

test("parseRef reconhece formatos comuns", () => {
  assert.deepEqual(core.parseRef("João 3:16"), { b: 42, c: 3, v1: 16, v2: 16 });
  assert.deepEqual(core.parseRef("Sl 23"), { b: 18, c: 23, v1: null, v2: null });
  assert.deepEqual(core.parseRef("1 Co 13:4-7"), { b: 45, c: 13, v1: 4, v2: 7 });
  assert.deepEqual(core.parseRef("Gn 1,1"), { b: 0, c: 1, v1: 1, v2: 1 });
  assert.equal(core.parseRef("texto solto"), null);
  assert.equal(core.parseRef(""), null);
});

test("refLabel formata a referência", () => {
  assert.equal(core.refLabel(core.parseRef("João 3:16")), "João 3:16");
  assert.equal(core.refLabel(core.parseRef("Salmos 23")), "Salmos 23");
  assert.equal(core.refLabel(core.parseRef("João 3:16-18")), "João 3:16-18");
});

test("norm remove acentos, espaços e pontos", () => {
  assert.equal(core.norm("  Gênesis "), "genesis");
  assert.equal(core.norm("1. Coríntios"), "1corintios");
});

test("segsOf separa acordes da letra", () => {
  assert.deepEqual(core.segsOf("[G]Tu és o pas[D]tor"), [
    { ch: "G", tx: "Tu és o pas" },
    { ch: "D", tx: "tor" }
  ]);
});

test("parseCP separa estrofes e rótulos", () => {
  const st = core.parseCP("{Verso}\n[G]Tu[D] \n\n{Refrão}\n[Em]Nada[C]");
  assert.equal(st.length, 2);
  assert.equal(st[0].label, "Verso");
  assert.equal(st[1].label, "Refrão");
  assert.equal(st[1].lines[0][0].ch, "Em");
});

test("detectKey encontra o tom pelo primeiro acorde", () => {
  assert.equal(core.detectKey("[G]Tu [D]tor"), "G");
  assert.equal(core.detectKey("[Am]eu [C]"), "Am");
  assert.equal(core.detectKey("sem acordes"), "");
});

test("keyShift e keyParts", () => {
  assert.equal(core.keyShift("G", 2), "A");
  assert.equal(core.keyShift("Am", 1), "Bbm");
  assert.deepEqual(core.keyParts("F#m"), { r: "F#", m: "m" });
  assert.equal(core.normKey("Bb"), "Bb");
});

test("transposeCP mantém a letra e troca os acordes", () => {
  const cp = "[G]Tu és o pas[D]tor";
  assert.equal(core.transposeCP(cp, 2, "A"), "[A]Tu és o pas[E]tor");
});

test("setSongKey transpõe e guarda o tom original", () => {
  const s = { tom: "G", tomOrig: "G", cp: "[G]Tu [D]bom" };
  core.setSongKey(s, "A");
  assert.equal(s.tom, "A");
  assert.equal(s.cp, "[A]Tu [E]bom");
  assert.equal(s.tomOrig, "G");
});

test("shiftSong sobe e desce meio tom", () => {
  const s = { tom: "C", tomOrig: "C", cp: "[C]la [F]la" };
  core.shiftSong(s, 1);
  assert.equal(s.tom, "C#");
  assert.equal(s.cp, "[C#]la [F#]la");
  core.shiftSong(s, -1);
  assert.equal(s.tom, "C");
  assert.equal(s.cp, "[C]la [F]la");
});

test('convertCifra converte cifra "acorde em cima" e detecta o tom', () => {
  const r = core.convertCifra("Tom: D\n\nD          A\nTu és o pastor");
  assert.equal(r.converted, true);
  assert.equal(r.tom, "D");
  assert.match(r.cp, /\[D\]/);
  assert.match(r.cp, /\[A\]/);
});

test("convertCifra não quebra texto já em colchetes", () => {
  const r = core.convertCifra("[G]Tu [D]bom");
  assert.equal(r.converted, false);
  assert.equal(r.cp, "[G]Tu [D]bom");
});

test("catálogo e hinos estão disponíveis", () => {
  const b = require("../js/biblioteca.js");
  assert.ok(b.HINOS.length > 0);
  assert.ok(b.CATALOGO.length > 0);
  assert.ok(b.CATS.includes("Adoração"));
  assert.equal(b.BUILTIN.length, b.HINOS.length + b.CATALOGO.length + 1);
  assert.ok(b.SAMPLE.cp.includes("[G]"));
});

test("isChordLine reconhece acordes entre parênteses com espaços e anotações como (Frase 1)", () => {
  assert.equal(core.isChordLine("( C9 G D )"), true);
  assert.equal(core.isChordLine("(C C4 C C4)"), true);
  assert.equal(core.isChordLine("F (Frase 1)"), true);
  assert.equal(core.isChordLine("Mais uma vez, de novo"), false);
});

test("paginateSong divide músicas grandes em até 5 páginas e descarta linhas só de acordes", () => {
  const blocos = [];
  for (let i = 1; i <= 40; i++) blocos.push(`[C9]Linha cantada número ${i}`);
  blocos.push("( C9 G D )\n( C9 G D )\n( C9 G D )");
  const st = core.parseCP(blocos.join("\n\n"));
  const pags = core.paginateSong(st, 5);
  assert.equal(pags.length, 5);
  const todasLinhas = pags.flatMap((p) => p.flatMap((s) => s.lines.map((l) => l.map((g) => g.tx).join(""))));
  assert.equal(todasLinhas.length, 40);
  assert.ok(todasLinhas.every((t) => !/\(\s*C9/.test(t)));
});

test("parseCP e paginateSong preservam Intro, Verso 1, Refrão e Ponte (mesmo com linha vazia após rótulo)", () => {
  const cp = `Intro: (C C4 C C4)

{Verso 1}

[C]Te amo, Deus
[F7M/C]Tua graça nunca [C]falha

Refrão:
[F7M/C]És fiel em todo [C]tempo

Ponte:

[C/E]Tua bondade me [F7M/C]seguirá`;
  const st = core.parseCP(cp);
  const pags = core.paginateSong(st, 3);
  const labels = pags.flatMap((p) => p.map((s) => s.label));
  assert.deepEqual(labels, ["Introdução", "Verso 1", "Refrão", "Ponte"]);
  assert.equal(pags[0][0].instrumental, true);
  assert.deepEqual(pags[0][0].chords, ["C", "C4", "C", "C4"]);
});

test("buildSongPages cria 1 tela por seção única (Intro, Verso 1, Refrão, Verso 2, Ponte) sem duplicar repetições", () => {
  const cp = `Intro: (C C4 C C4)

Verso 1:
[C]Te amo, Deus
[F]Tua graça nunca falha
[G]Todos os dias
[Am]Eu estou em Tuas mãos

Refrão:
[F]És fiel em todo tempo
[C]Em todo tempo Tu és bom
[F]Com todo fôlego que tenho
[G]Eu cantarei da bondade de Deus

Verso 2:
[C]Tua doce voz
[F]Que me guia em meio ao fogo
[G]Na escuridão
[Am]Tua presença me conforta

Refrão:
[F]És fiel em todo tempo
[C]Em todo tempo Tu és bom
[F]Com todo fôlego que tenho
[G]Eu cantarei da bondade de Deus

Ponte:
[C/E]Tua bondade me seguirá
[G]Me seguirá Senhor
[C/E]Eu me rendo a Ti meu ser
[G]Entrego tudo a Ti

Refrão:
[F]És fiel em todo tempo
[C]Em todo tempo Tu és bom
[F]Com todo fôlego que tenho
[G]Eu cantarei da bondade de Deus`;
  const secs = core.buildSongPages(core.parseCP(cp), 10);
  assert.deepEqual(
    secs.map((s) => s.label),
    ["Introdução", "Verso 1", "Refrão", "Verso 2", "Ponte"]
  );
  assert.equal(secs[0].paginas, 5);
});
