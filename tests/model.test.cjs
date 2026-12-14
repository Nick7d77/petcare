'use strict';
const assert = require('node:assert/strict');
const M = require('../model.js');
const H = 3600000;
const NOW = M.startMs('2026-11-27', '09:00');
const TOMORROW = '2026-11-28';
const input = (extra = {}) => ({ serviceId: 'grooming', petId: 'nala', date: TOMORROW, time: '09:00', notes: '', accepted: true, ...extra });
const init = () => M.getInitialState(NOW);
const request = (state = init(), extra = {}, now = NOW) => M.createReservation(state, input(extra), now);
function freeze(x) { if (x && typeof x === 'object') { Object.values(x).forEach(freeze); Object.freeze(x); } return x; }
const tests = [];
function test(name, fn) { tests.push([name, fn]); }

test('Bogotá date and strict local date/time parsing', () => {
  assert.equal(M.dateBogota(Date.parse('2026-11-28T04:59:59Z')), '2026-11-27');
  assert.equal(M.dateBogota(Date.parse('2026-11-28T05:00:00Z')), '2026-11-28');
  assert.equal(M.startMs(TOMORROW, '09:00'), Date.parse('2026-11-28T14:00:00Z'));
  assert.ok(Number.isNaN(M.startMs('2026-02-30', '09:00')));
  assert.ok(Number.isNaN(M.startMs(TOMORROW, '24:00')));
});

test('24-hour lead time is inclusive, and one millisecond short is rejected', () => {
  const a = request(); assert.equal(a.ok, true); assert.equal(a.reservation.start - NOW, 24 * H);
  assert.equal(request(init(), {}, NOW + 1).ok, false);
  assert.match(request(init(), {}, NOW + 1).error, /24 horas/);
  assert.equal(M.slotsForDate('grooming', TOMORROW, init(), NOW)[0].available, true);
  assert.equal(M.slotsForDate('grooming', TOMORROW, init(), NOW + 1)[0].available, false);
});

test('12-hour response deadline expires exactly at the limit without mutation', () => {
  const a = request(); const before = JSON.stringify(a.state);
  assert.equal(M.syncExpired(a.state, NOW + 12 * H - 1).reservations[0].status, 'PENDIENTE');
  const after = M.syncExpired(a.state, NOW + 12 * H);
  assert.equal(after.reservations[0].status, 'VENCIDA');
  assert.equal(JSON.stringify(a.state), before);
  assert.equal(M.decideReservation(a.state, a.reservation.id, 'confirm', '', NOW + 12 * H - 1).ok, true);
  const late = M.decideReservation(a.state, a.reservation.id, 'confirm', '', NOW + 12 * H);
  assert.equal(late.ok, false); assert.equal(late.state.reservations[0].status, 'VENCIDA');
  assert.equal(M.syncExpired(after, NOW + 13 * H).audit.length, after.audit.length);
});

test('Cancellation allows exactly two hours and requires a reason', () => {
  const a = request(); const b = M.decideReservation(a.state, a.reservation.id, 'confirm', '', NOW + 1);
  const cutoff = a.reservation.start - 2 * H;
  assert.equal(M.cancelReservation(b.state, a.reservation.id, 'Cambio de planes', cutoff).ok, true);
  assert.equal(M.cancelReservation(b.state, a.reservation.id, 'Cambio de planes', cutoff + 1).ok, false);
  assert.equal(M.cancelReservation(b.state, a.reservation.id, '   ', cutoff).ok, false);
  assert.equal(b.state.reservations[0].status, 'CONFIRMADA');
});

test('Pending and confirmed intervals block the same provider across services, but touching intervals are allowed', () => {
  const a = request();
  assert.equal(request(a.state, { serviceId: 'nails' }).ok, false);
  assert.equal(request(a.state, { serviceId: 'cat-bath', petId: 'milo' }).ok, false);
  assert.equal(request(a.state, { serviceId: 'nails', time: '10:00' }).ok, true);
  assert.equal(request(a.state, { serviceId: 'walk' }).ok, true);
  const b = M.decideReservation(a.state, a.reservation.id, 'confirm', '', NOW + 1);
  assert.equal(request(b.state, { serviceId: 'nails' }).ok, false);
  const long = request(init(), { serviceId: 'care' });
  assert.equal(request(long.state, { serviceId: 'care', time: '10:00' }).ok, false);
  assert.equal(request(long.state, { serviceId: 'care', time: '11:00' }).ok, true);
});

test('Expired and cancelled requests release capacity', () => {
  const early = request(init(), {}, NOW - 12 * H);
  const atExpiry = request(early.state, {}, NOW);
  assert.equal(atExpiry.ok, true);
  assert.equal(atExpiry.state.reservations[0].status, 'VENCIDA');
  const a = request(); const cancelled = M.cancelReservation(a.state, a.reservation.id, 'Ya no se necesita', NOW);
  assert.equal(request(cancelled.state).ok, true);
});

test('Compatibility, conditions and known slot validation are enforced', () => {
  assert.equal(request(init(), { petId: 'milo' }).ok, false);
  assert.match(request(init(), { petId: 'milo' }).error, /compatible/);
  assert.equal(request(init(), { accepted: false }).ok, false);
  assert.equal(request(init(), { time: '09:30' }).ok, false);
  assert.equal(request(init(), { serviceId: 'unknown' }).ok, false);
  const largeCat = M.savePet(init(), { id: 'milo', name: 'Milo', species: 'Gato', size: 'Grande' }, NOW);
  assert.equal(request(largeCat.state, { serviceId: 'cat-bath', petId: 'milo' }).ok, false);
});

test('All catalogue filters combine with AND and query matching ignores accents', () => {
  const f = { query: 'bano', category: 'grooming', species: 'Perro', zone: 'Norte', maxPrice: 45000 };
  assert.deepEqual(M.filterServices(f, init()).map(s => s.id), ['grooming']);
  assert.equal(M.filterServices({ ...f, maxPrice: 44999 }, init()).length, 0);
  assert.equal(M.filterServices({ ...f, zone: 'Sur' }, init()).length, 0);
  assert.equal(M.filterServices({ ...f, species: 'Gato' }, init()).length, 0);
  assert.equal(M.filterServices({ ...f, category: 'walk' }, init()).length, 0);
  assert.equal(M.filterServices({}, init()).length, 6);
});

test('Provider suspension prevents new requests and confirmation without cancelling confirmed reservations', () => {
  const a = request(); const confirmed = M.decideReservation(a.state, a.reservation.id, 'confirm', '', NOW);
  const suspended = M.toggleProvider(confirmed.state, 'p1', NOW);
  assert.equal(suspended.state.reservations[0].status, 'CONFIRMADA');
  assert.equal(suspended.state.reservations[0].providerSuspended, true);
  assert.equal(request(suspended.state, { time: '11:00' }).ok, false);
  assert.equal(M.slotsForDate('grooming', TOMORROW, suspended.state, NOW).every(s => !s.available), true);
  const pendingSuspended = M.toggleProvider(a.state, 'p1', NOW);
  assert.equal(pendingSuspended.state.reservations[0].status, 'RECHAZADA');
  assert.match(pendingSuspended.state.reservations[0].reason, /administración/);
  assert.equal(M.decideReservation(pendingSuspended.state, a.reservation.id, 'confirm', '', NOW + 1).ok, false);
  const activated = M.toggleProvider(suspended.state, 'p1', NOW);
  assert.equal(activated.state.reservations[0].providerSuspended, false);
  assert.equal(request(activated.state, { time: '11:00' }).ok, true);
});

test('Suspended providers and paused services are omitted from every catalogue query', () => {
  const paused = { ...init(), serviceOverrides: { walk: { active: false } } };
  assert.equal(M.filterServices({}, paused).some(s => s.id === 'walk'), false);
  assert.deepEqual(M.filterServices({ query: 'paseo' }, paused), []);
  const suspended = M.toggleProvider(paused, 'p1', NOW);
  assert.deepEqual(M.filterServices({}, suspended.state).map(s => s.id), ['care', 'veterinary']);
  assert.deepEqual(M.filterServices({ category: 'grooming' }, suspended.state), []);
  const activated = M.toggleProvider(suspended.state, 'p1', NOW + 1);
  assert.equal(M.filterServices({}, activated.state).length, 5);
});

test('Suspension applies administrative transitions atomically in the model without reopening history', () => {
  const first = request();
  const confirmed = M.decideReservation(first.state, first.reservation.id, 'confirm', '', NOW);
  const pending = request(confirmed.state, { time: '11:00' });
  const otherProvider = request(pending.state, { serviceId: 'walk' });
  const original = freeze(otherProvider.state);
  const before = JSON.stringify(original);
  const reason = 'Revisión administrativa de la información del proveedor.';
  const suspended = M.toggleProvider(original, 'p1', NOW + 1, reason);
  assert.equal(suspended.ok, true);
  assert.equal(JSON.stringify(original), before);
  const storedConfirmed = suspended.state.reservations.find(r => r.id === first.reservation.id);
  const storedPending = suspended.state.reservations.find(r => r.id === pending.reservation.id);
  assert.equal(storedConfirmed.status, 'CONFIRMADA');
  assert.equal(storedConfirmed.providerSuspensionReason, reason);
  assert.equal(storedConfirmed.providerSuspendedAt, NOW + 1);
  assert.equal(storedPending.status, 'RECHAZADA');
  assert.equal(storedPending.reason, reason);
  assert.equal(suspended.state.reservations.find(r => r.id === otherProvider.reservation.id).status, 'PENDIENTE');
  const rejectionEvent = suspended.state.audit.find(e => e.entityId === pending.reservation.id && e.type === 'SOLICITUD_RECHAZADA');
  assert.equal(rejectionEvent.previousStatus, 'PENDIENTE');
  assert.equal(rejectionEvent.newStatus, 'RECHAZADA');
  assert.equal(rejectionEvent.reason, reason);
  assert.equal(rejectionEvent.actor, 'administrador (demo)');
  const activated = M.toggleProvider(suspended.state, 'p1', NOW + 2);
  assert.equal(activated.state.reservations.find(r => r.id === pending.reservation.id).status, 'RECHAZADA');
  assert.equal(activated.state.reservations.find(r => r.id === first.reservation.id).providerSuspended, false);
  assert.equal(request(activated.state, { time: '11:00' }).ok, true);
  assert.equal(request(activated.state).ok, false);
  assert.ok(activated.state.audit.some(e => e.type === 'ALERTA_PROVEEDOR_RETIRADA'));
});

test('Accepted service conditions are an independent snapshot preserved after catalogue edits', () => {
  const conditions = ['Condición acordada al reservar.'];
  const state = { ...init(), serviceOverrides: { grooming: { conditions } } };
  const a = request(state);
  assert.equal(a.ok, true);
  assert.deepEqual(a.reservation.conditions, conditions);
  assert.notEqual(a.reservation.conditions, conditions);
  conditions[0] = 'Condición posterior.';
  conditions.push('Una condición adicional.');
  assert.deepEqual(a.reservation.conditions, ['Condición acordada al reservar.']);
  const confirmed = M.decideReservation(a.state, a.reservation.id, 'confirm', '', NOW + 1);
  const cancelled = M.cancelReservation(confirmed.state, a.reservation.id, 'Cambio de planes', NOW + 2);
  assert.deepEqual(cancelled.reservation.conditions, ['Condición acordada al reservar.']);
});

test('Reject reasons, completion time and terminal states are enforced', () => {
  const a = request();
  assert.equal(M.decideReservation(a.state, a.reservation.id, 'reject', ' ', NOW).ok, false);
  const rejected = M.decideReservation(a.state, a.reservation.id, 'reject', 'No puedo atender', NOW);
  assert.equal(rejected.reservation.status, 'RECHAZADA');
  assert.equal(M.decideReservation(rejected.state, a.reservation.id, 'confirm', '', NOW).ok, false);
  assert.equal(M.cancelReservation(rejected.state, a.reservation.id, 'Cambio', NOW).ok, false);
  assert.equal(M.decideReservation(a.state, a.reservation.id, 'complete', '', NOW).ok, false);
  const b = M.decideReservation(a.state, a.reservation.id, 'confirm', '', NOW);
  assert.equal(M.decideReservation(b.state, a.reservation.id, 'complete', '', a.reservation.end - 1).ok, false);
  const completed = M.decideReservation(b.state, a.reservation.id, 'complete', '', a.reservation.end);
  assert.equal(completed.reservation.status, 'REALIZADA');
  assert.equal(M.decideReservation(completed.state, a.reservation.id, 'confirm', '', a.reservation.end).ok, false);
});

test('Pet archiving preserves history and forbids future active reservations', () => {
  const a = request();
  assert.equal(M.archivePet(a.state, 'nala', NOW).ok, false);
  const b = M.cancelReservation(a.state, a.reservation.id, 'Otra fecha', NOW);
  const archived = M.archivePet(b.state, 'nala', NOW);
  assert.equal(archived.ok, true); assert.equal(archived.pet.archived, true);
  assert.equal(archived.state.reservations[0].petName, 'Nala');
  assert.equal(request(archived.state).ok, false);
  const created = M.savePet(init(), { name: ' Luna ', species: 'Gato', size: 'Pequeño' }, NOW);
  assert.equal(created.ok, true); assert.equal(created.pet.name, 'Luna');
  assert.equal(created.state.pets.length, 3);
});

test('Updates are immutable and reservation snapshots do not change after later edits', () => {
  const original = freeze(init()); const originalJson = JSON.stringify(original);
  const a = request(original); assert.equal(a.ok, true); assert.equal(JSON.stringify(original), originalJson);
  assert.notEqual(a.state, original); assert.equal(original.reservations.length, 0);
  const b = M.savePet(a.state, { id: 'nala', name: 'Nala nueva', species: 'Perro', size: 'Mediano' }, NOW);
  assert.equal(b.state.reservations[0].petName, 'Nala');
  const override = { ...b.state, serviceOverrides: { grooming: { price: 99999, duration: 90, name: 'Nombre cambiado' } } };
  assert.equal(M.serviceFor('grooming', override).price, 99999);
  assert.equal(override.reservations[0].price, 45000);
  assert.equal(override.reservations[0].duration, 60);
  assert.equal(override.reservations[0].serviceName, 'Baño y corte');
  assert.equal(override.reservations[0].provider, 'Proveedor Demo A');
  assert.equal(override.reservations[0].expiresAt, NOW + 12 * H);
  const untouched = M.getInitialState(); untouched.pets[0].name = 'Otro';
  assert.equal(M.pets[0].name, 'Nala'); assert.equal(init().pets[0].name, 'Nala');
});

let failed = 0;
for (const [name, fn] of tests) {
  try { fn(); console.log('PASS ' + name); }
  catch (e) { failed++; console.error('FAIL ' + name); console.error(e); }
}
console.log(`\n${tests.length - failed}/${tests.length} tests passed.`);
if (failed) process.exitCode = 1;
