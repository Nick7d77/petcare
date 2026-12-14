'use strict';
const assert = require('node:assert/strict');
const test = require('node:test');
const K = require('../kanban.js');

function emptyBoard() {
  return { version: 1, items: K.initialState().items.map(item => ({ ...item, status: 'todo', blocked: false, blockReason: '' })) };
}
function move(state, id, status) {
  const result = K.moveItem(state, id, status);
  assert.equal(result.ok, true, result.error);
  return result.state;
}
function freeze(value) {
  if (value && typeof value === 'object') {
    Object.values(value).forEach(freeze);
    Object.freeze(value);
  }
  return value;
}

test('The seed contains the six real issue IDs without invented dates or history', () => {
  const state = K.initialState();
  assert.equal(K.validateState(state).ok, true);
  assert.deepEqual(state.items.map(item => item.id), [1, 2, 3, 4, 5, 6]);
  assert.equal(state.items.find(item => item.id === 5).status, 'todo');
  assert.equal(state.items.find(item => item.id === 6).status, 'todo');
  assert.equal(K.STORAGE_KEY, 'petcare-kanban-v1');
  assert.equal(Object.hasOwn(state, 'history'), false);
  assert.equal(state.items.some(item => Object.hasOwn(item, 'startedAt')), false);
});

test('The active columns enforce one item each, with total WIP at most two', () => {
  let state = move(emptyBoard(), 1, 'doing');
  const before = JSON.stringify(state);
  const rejected = K.moveItem(state, 2, 'doing');
  assert.equal(rejected.ok, false);
  assert.match(rejected.error, /En desarrollo.*límite WIP de 1/);
  assert.equal(rejected.state, state);
  assert.equal(JSON.stringify(state), before);
  state = move(state, 2, 'review');
  assert.equal(K.counts(state).active, 2);
  assert.equal(K.moveItem(state, 3, 'doing').ok, false);
  assert.equal(K.moveItem(state, 3, 'review').ok, false);
  assert.equal(K.TOTAL_WIP_LIMIT, 2);
});

test('Blocked work remains in WIP and cannot be moved to bypass its limit', () => {
  let state = move(emptyBoard(), 1, 'doing');
  const blocked = K.setBlocked(state, 1, true, '  Falta verificar un criterio  ');
  assert.equal(blocked.ok, true);
  state = blocked.state;
  assert.equal(state.items[0].blockReason, 'Falta verificar un criterio');
  assert.equal(K.counts(state).active, 1);
  assert.equal(K.counts(state).blocked, 1);
  assert.equal(K.counts(state).byStatus.doing, 1);
  assert.equal(K.moveItem(state, 2, 'doing').ok, false);
  ['todo', 'ready', 'review', 'done'].forEach(status => {
    const rejected = K.moveItem(state, 1, status);
    assert.equal(rejected.ok, false);
    assert.match(rejected.error, /bloqueada/);
  });
  const unblocked = K.setBlocked(state, 1, false, '');
  assert.equal(unblocked.ok, true);
  assert.equal(unblocked.state.items[0].blockReason, '');
  assert.equal(K.counts(unblocked.state).active, 1);
  assert.equal(K.counts(unblocked.state).blocked, 0);
  assert.equal(K.moveItem(unblocked.state, 1, 'review').ok, true);
});

test('Reopening a completed item requires capacity in the target active state', () => {
  let state = move(emptyBoard(), 1, 'done');
  state = move(state, 2, 'doing');
  const rejected = K.moveItem(state, 1, 'doing');
  assert.equal(rejected.ok, false);
  assert.equal(state.items[0].status, 'done');
  state = move(state, 2, 'review');
  const reopened = K.moveItem(state, 1, 'doing');
  assert.equal(reopened.ok, true);
  assert.equal(K.counts(reopened.state).active, 2);
  assert.equal(reopened.state.items[0].status, 'doing');
});

test('A transfer between active columns keeps total WIP and checks the destination', () => {
  let state = move(emptyBoard(), 1, 'doing');
  state = move(state, 2, 'review');
  assert.equal(K.moveItem(state, 1, 'review').ok, false);
  state = move(state, 2, 'done');
  const transferred = move(state, 1, 'review');
  assert.equal(K.counts(transferred).active, 1);
  assert.equal(K.counts(transferred).byStatus.doing, 0);
  assert.equal(K.counts(transferred).byStatus.review, 1);
});

test('Malformed persisted states, duplicates and excess WIP are rejected', () => {
  [null, {}, [], { version: 2, items: [] }, { version: 1, items: [] }].forEach(state => {
    assert.equal(K.validateState(state).ok, false);
  });
  const duplicate = emptyBoard(); duplicate.items[1].id = 1;
  assert.equal(K.validateState(duplicate).ok, false);
  const unknown = emptyBoard(); unknown.items[0].id = 99;
  assert.equal(K.validateState(unknown).ok, false);
  const invalidStatus = emptyBoard(); invalidStatus.items[0].status = 'unknown';
  assert.equal(K.validateState(invalidStatus).ok, false);
  const sameColumn = emptyBoard(); sameColumn.items[0].status = sameColumn.items[1].status = 'review';
  assert.equal(K.validateState(sameColumn).ok, false);
  const total = emptyBoard(); total.items[0].status = total.items[1].status = 'doing'; total.items[2].status = 'review';
  assert.match(K.validateState(total).error, /WIP total/);
  const badBlock = emptyBoard(); badBlock.items[0].blocked = true; badBlock.items[0].blockReason = 'Sin iniciar';
  assert.equal(K.validateState(badBlock).ok, false);
  const staleReason = emptyBoard(); staleReason.items[0].blockReason = 'Razón obsoleta';
  assert.equal(K.validateState(staleReason).ok, false);
});

test('Commands validate IDs, states, blocked flags and reasons', () => {
  const state = emptyBoard();
  assert.equal(K.moveItem(state, 9, 'ready').ok, false);
  assert.equal(K.moveItem(state, '1', 'ready').ok, false);
  assert.equal(K.moveItem(state, 1, 'missing').ok, false);
  assert.equal(K.moveItem(state, 1, 'todo').ok, false);
  assert.equal(K.setBlocked(state, 1, true, 'No iniciada').ok, false);
  const active = move(state, 1, 'doing');
  [null, '', '  ', 'ab', 'x'.repeat(241)].forEach(reason => assert.equal(K.setBlocked(active, 1, true, reason).ok, false));
  assert.equal(K.setBlocked(active, 1, 'true', 'Texto válido').ok, false);
  assert.equal(K.setBlocked(active, 9, true, 'Texto válido').ok, false);
});

test('Successful commands do not mutate existing states or future seeds', () => {
  const state = freeze(emptyBoard());
  const previous = JSON.stringify(state);
  const active = move(state, 1, 'doing');
  assert.equal(JSON.stringify(state), previous);
  assert.notEqual(active, state);
  const blocked = K.setBlocked(freeze(active), 1, true, 'Comprobación pendiente');
  assert.equal(blocked.ok, true);
  assert.equal(active.items[0].blocked, false);
  const originalSeed = JSON.stringify(K.initialState());
  const fresh = K.initialState(); fresh.items[0].status = 'review';
  assert.equal(JSON.stringify(K.initialState()), originalSeed);
});
