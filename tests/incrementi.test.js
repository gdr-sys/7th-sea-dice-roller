// Gli Incrementi: i dadi si raggruppano in serie da 10 (o da 15) sprecandone il meno possibile.
const test = require('node:test');
const assert = require('node:assert/strict');
const estrai = require('./estrai');

const conta = (dadi, { modo = 10, solo15 = false, lupo = false, sbarramento = false } = {}) => {
  const spunte = { lupoDiMare: lupo, sbarramento };
  const { findBestPartition } = estrai(['findBestPartition'], { document: { getElementById: (id) => ({ checked: spunte[id] }) } });
  return findBestPartition(dadi, modo, false, solo15);
};

test('serie da 10 semplici', () => {
  assert.equal(conta([10]).totalIncrements, 1);
  assert.equal(conta([5, 5]).totalIncrements, 1);
  assert.equal(conta([4, 5]).totalIncrements, 0);
  assert.equal(conta([]).totalIncrements, 0);
});

test('trova il raggruppamento migliore, non il primo che capita', () => {
  assert.equal(conta([9, 1, 8, 2, 7, 3]).totalIncrements, 3);
  assert.equal(conta([6, 6, 4, 4]).totalIncrements, 2);
});

test('una serie da 15 vale due Incrementi', () => {
  assert.equal(conta([10, 5], { modo: 15 }).totalIncrements, 2);
  assert.equal(conta([10, 5, 6, 4], { modo: 15 }).totalIncrements, 3);
  assert.equal(conta([10, 5], { modo: 15, solo15: true }).totalIncrements, 1);
});

test('Lupo di mare fa valere 10 ogni 9', () => {
  assert.equal(conta([9]).totalIncrements, 0);
  assert.equal(conta([9], { lupo: true }).totalIncrements, 1);
});

test('ogni dado finisce in una serie o tra gli avanzi, mai due volte', () => {
  for (let i = 0; i < 60; i++) {
    const dadi = Array.from({ length: 1 + (i % 9) }, (_, j) => 1 + ((i * 7 + j * 3) % 10));
    const r = conta(dadi);
    const usati = [...r.sets.flatMap((s) => [...s.v]), ...r.leftovers].sort((a, b) => a - b);
    assert.deepEqual(usati, [...dadi].sort((a, b) => a - b));
    for (const s of r.sets) assert.ok(s.t >= 10);
  }
});
