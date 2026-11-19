// Test della libreria: node --test motion-knowledge/tests/
// Per ogni tecnica: spec valida, checks dichiarati con i default e con ogni tests/*.params.json,
// fotogrammi interi, continuità tra fase in e fase out. Per gli easing: estremi 0 e 1.
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import {caricaTutto, validaSpec, validaRicetta, eseguiChecks} from '../scripts/valida.mjs';
import {risolviSpec, statoElemento} from '../runtimes/shared/motionspec.mjs';
import {easing, NOMI} from '../runtimes/shared/easing.mjs';

const {specs, ricette} = caricaTutto();

test('easing: f(0)=0 e f(1)=1 per tutte le curve', () => {
  for (const n of [...NOMI, 'cubic-bezier(0.16, 1, 0.3, 1)', 'spring(0.8)', 'spring(1)', 'back.out(1.4)']) {
    const f = easing(n);
    assert.ok(Math.abs(f(0)) < 1e-9, `${n}(0)=${f(0)}`);
    assert.ok(Math.abs(f(1) - 1) < 1e-9, `${n}(1)=${f(1)}`);
  }
  assert.throws(() => easing('elastico.out'));
});

for (const [slug, {spec, file}] of specs) {
  const casi = [['default', {}]];
  const dir = path.join(path.dirname(file), 'tests');
  if (fs.existsSync(dir)) for (const f of fs.readdirSync(dir).filter((x) => x.endsWith('.params.json'))) casi.push([f, JSON.parse(fs.readFileSync(path.join(dir, f), 'utf8'))]);

  test(`${slug}: spec valida`, () => {
    const {err} = validaSpec(spec);
    assert.deepEqual(err, []);
  });

  for (const [nome, params] of casi) {
    test(`${slug} [${nome}]: checks dichiarati e fotogrammi interi`, () => {
      const err = [];
      eseguiChecks(spec, params, err);
      assert.deepEqual(err, []);
      const R = risolviSpec(spec, params);
      assert.ok(Number.isInteger(R.durata) && R.durata > 0);
      for (const t of R.tracce) for (const k of t.keyframes) assert.ok(Number.isInteger(k.frame), `${t.proprieta} frame ${k.frame}`);
    });
  }

  if (spec.parameters.phase) test(`${slug}: lo stato finale della fase in coincide con l'iniziale della fase out`, () => {
    const Rin = risolviSpec(spec, {}), Rout = risolviSpec(spec, {phase: 'out'});
    for (const el of Rin.elementi) {
      const a = statoElemento(Rin, el.id, Rin.durata - 1), b = statoElemento(Rout, el.id, 0);
      assert.deepEqual(Object.keys(a).sort(), Object.keys(b).sort());
      for (const k of Object.keys(a)) assert.deepEqual(a[k].valore, b[k].valore, `${el.id}.${k}`);
    }
  });
}

for (const [id, {ricetta}] of ricette) {
  test(`ricetta ${id}: valida e senza sovrapposizioni sullo stesso livello`, () => {
    const {err} = validaRicetta(ricetta, new Map([...specs].map(([k, v]) => [k, v.spec])));
    assert.deepEqual(err, []);
  });
}
