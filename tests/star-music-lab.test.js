// SPDX-License-Identifier: AGPL-3.0-or-later
// Copyright (C) 2026 Pedro Sordo Martínez <amurlaniakea@gmail.com>
import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";

const html = fs.readFileSync("index.html", "utf8");
const readme = fs.readFileSync("README.md", "utf8");

test("Licencia AGPL-3.0-or-later y autoría presentes", () => {
  assert.match(html, /SPDX-License-Identifier: AGPL-3\.0-or-later/);
  assert.match(html, /Pedro Sordo Martínez/);
  assert.match(html, /amurlaniakea@gmail\.com/);
  assert.ok(fs.existsSync("LICENSE"));
});

test("Soporte trilingüe ES / EN / FR en interfaz y README", () => {
  assert.match(html, /data-lang="es"/);
  assert.match(html, /data-lang="en"/);
  assert.match(html, /data-lang="fr"/);
  assert.match(readme, /Español \(ES\)/);
  assert.match(readme, /English \(EN\)/);
  assert.match(readme, /Français \(FR\)/);
});

test("Contiene los 7 modos griegos, síntesis Web Audio y enlace a GitHub", () => {
  ["major","dorian","phrygian","lydian","mixolydian","minor","locrian"].forEach((m) => {
    assert.ok(html.includes(`"${m}"`), `Falta modo ${m}`);
  });
  assert.match(html, /AudioContext/);
  assert.match(html, /https:\/\/github\.com\/amurlaniakea\/star-music-lab/);
});
