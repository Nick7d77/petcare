(function (root, factory) {
  'use strict';
  const api = factory();
  if (typeof module === 'object' && module.exports) module.exports = api;
  if (root) root.PetCareModel = api;
})(typeof globalThis !== 'undefined' ? globalThis : this, function () {
  'use strict';

  const HOUR = 60 * 60 * 1000;
  const MINUTE = 60 * 1000;
  const SLOT_TIMES = ['09:00', '10:00', '11:00', '14:00', '15:00', '16:00'];
  const SPECIES = ['Perro', 'Gato'];
  const SIZES = ['Pequeño', 'Mediano', 'Grande'];
  const ACTIVE = new Set(['PENDIENTE', 'CONFIRMADA']);
  const TERMINAL = new Set(['RECHAZADA', 'VENCIDA', 'CANCELADA', 'REALIZADA']);

  function freeze(value) {
    if (value && typeof value === 'object' && !Object.isFrozen(value)) {
      Object.keys(value).forEach(function (key) { freeze(value[key]); });
      Object.freeze(value);
    }
    return value;
  }
  function copy(value) {
    if (Array.isArray(value)) return value.map(copy);
    if (value && typeof value === 'object') {
      return Object.keys(value).reduce(function (out, key) { out[key] = copy(value[key]); return out; }, {});
    }
    return value;
  }
  function id(prefix, now) {
    const c = typeof globalThis !== 'undefined' && globalThis.crypto;
    return prefix + '_' + (c && typeof c.randomUUID === 'function'
      ? c.randomUUID()
      : Number(now).toString(36) + '_' + Math.random().toString(36).slice(2) + '_' + Math.random().toString(36).slice(2));
  }
  function normalize(value) {
    return String(value == null ? '' : value).normalize('NFD').replace(/[\u0300-\u036f]/g, '').trim().toLowerCase();
  }
  function clean(value) { return typeof value === 'string' ? value.trim() : ''; }
  function finiteNow(now) { return Number.isFinite(Number(now)); }
  function fail(state, error) { return { ok: false, state: state, error: error }; }
  function withAudit(state, type, entityId, message, now, details = {}) {
    return Object.assign({}, state, {
      audit: (state.audit || []).concat(Object.assign({ id: id('a', now), at: Number(now), type: type, entityId: entityId, message: message }, details))
    });
  }

  const services = freeze([
    {
      id: 'grooming', name: 'Baño y corte', category: 'grooming', providerId: 'p1', provider: 'Proveedor Demo A',
      zone: 'Norte', species: ['Perro'], sizes: ['Pequeño', 'Mediano', 'Grande'], duration: 60, price: 45000,
      description: 'Baño, cepillado y corte para perros, con atención individual en un establecimiento ficticio.',
      includes: ['Baño y secado', 'Cepillado', 'Corte acordado con el propietario'],
      conditions: ['Traer a la mascota con correa.', 'Informar alergias y necesidades de manejo.', 'Servicio de demostración académica.']
    },
    {
      id: 'cat-bath', name: 'Baño y cepillado felino', category: 'grooming', providerId: 'p1', provider: 'Proveedor Demo A',
      zone: 'Norte', species: ['Gato'], sizes: ['Pequeño', 'Mediano'], duration: 60, price: 55000,
      description: 'Sesión individual de aseo y cepillado para gatos en un entorno ficticio.',
      includes: ['Baño', 'Secado', 'Cepillado suave'],
      conditions: ['Usar un guacal o transportador seguro.', 'Informar necesidades de manejo.', 'Servicio de demostración académica.']
    },
    {
      id: 'walk', name: 'Paseo acompañado', category: 'walk', providerId: 'p2', provider: 'Proveedor Demo B',
      zone: 'Centro', species: ['Perro'], sizes: ['Pequeño', 'Mediano', 'Grande'], duration: 60, price: 25000,
      description: 'Paseo individual para perros con recorrido acordado en la zona Centro.',
      includes: ['Paseo de 60 minutos', 'Pausa de hidratación', 'Resumen del recorrido'],
      conditions: ['Entregar correa y arnés en buen estado.', 'Acordar el punto de encuentro.', 'Servicio de demostración académica.']
    },
    {
      id: 'care', name: 'Cuidado por dos horas', category: 'care', providerId: 'p3', provider: 'Proveedor Demo C',
      zone: 'Sur', species: ['Perro', 'Gato'], sizes: ['Pequeño', 'Mediano', 'Grande'], duration: 120, price: 65000,
      description: 'Acompañamiento individual por dos horas para perros o gatos en un espacio ficticio.',
      includes: ['Supervisión individual', 'Espacio de descanso', 'Reporte al finalizar'],
      conditions: ['Compartir las rutinas de la mascota.', 'Entregar su alimento si lo requiere.', 'Servicio de demostración académica.']
    },
    {
      id: 'veterinary', name: 'Consulta veterinaria general', category: 'veterinary', providerId: 'p4', provider: 'Proveedor Demo D',
      zone: 'Centro', species: ['Perro', 'Gato'], sizes: ['Pequeño', 'Mediano', 'Grande'], duration: 60, price: 80000,
      description: 'Reserva ficticia de una consulta veterinaria general para perros y gatos.',
      includes: ['Entrevista con el propietario', 'Revisión general', 'Registro de la consulta'],
      conditions: ['Presentar el historial de la mascota si está disponible.', 'No corresponde a atención de urgencias.', 'Servicio de demostración académica.']
    },
    {
      id: 'nails', name: 'Corte de uñas y limpieza', category: 'grooming', providerId: 'p1', provider: 'Proveedor Demo A',
      zone: 'Norte', species: ['Perro', 'Gato'], sizes: ['Pequeño', 'Mediano', 'Grande'], duration: 30, price: 20000,
      description: 'Sesión corta de cuidado básico con atención individual para perros o gatos.',
      includes: ['Corte de uñas', 'Limpieza superficial de patas'],
      conditions: ['Traer correa o transportador, según la especie.', 'Informar necesidades de manejo.', 'Servicio de demostración académica.']
    }
  ]);
  const pets = freeze([
    { id: 'nala', name: 'Nala', species: 'Perro', size: 'Mediano' },
    { id: 'milo', name: 'Milo', species: 'Gato', size: 'Pequeño' }
  ]);
  const providers = freeze([
    { id: 'p1', name: 'Proveedor Demo A', active: true },
    { id: 'p2', name: 'Proveedor Demo B', active: true },
    { id: 'p3', name: 'Proveedor Demo C', active: true },
    { id: 'p4', name: 'Proveedor Demo D', active: true }
  ]);

  function getInitialState(now = Date.now()) {
    return { version: 1, pets: copy(pets), reservations: [], audit: [], providers: copy(providers), serviceOverrides: {} };
  }
  function dateBogota(now = Date.now()) {
    if (!finiteNow(now)) return '';
    try { return new Date(Number(now) - 5 * HOUR).toISOString().slice(0, 10); } catch (e) { return ''; }
  }
  function startMs(date, time) {
    if (!/^\d{4}-\d{2}-\d{2}$/.test(String(date)) || !/^\d{2}:\d{2}$/.test(String(time))) return NaN;
    const hh = Number(time.slice(0, 2)), mm = Number(time.slice(3, 5));
    if (hh > 23 || mm > 59) return NaN;
    const value = Date.parse(date + 'T' + time + ':00-05:00');
    return Number.isFinite(value) && dateBogota(value) === date ? value : NaN;
  }
  function serviceFor(serviceId, state) {
    const base = services.find(function (s) { return s.id === serviceId; });
    if (!base) return null;
    const override = state && state.serviceOverrides && state.serviceOverrides[serviceId] || {};
    const result = Object.assign({}, copy(base), copy(override), { id: base.id, providerId: base.providerId });
    const provider = (state && state.providers || providers).find(function (p) { return p.id === base.providerId; });
    result.provider = provider ? provider.name : base.provider;
    result.providerActive = !!provider && provider.active !== false;
    result.active = result.active !== false && result.providerActive;
    return result;
  }
  function filterServices(filters = {}, state, now = Date.now()) {
    const query = normalize(filters.query);
    function selected(value) { return value != null && value !== '' && !['all', 'todos', 'todas'].includes(normalize(value)); }
    const hasMax = filters.maxPrice !== '' && filters.maxPrice != null && Number.isFinite(Number(filters.maxPrice));
    const hasDate = filters.date != null && filters.date !== '';
    if (hasDate && (typeof filters.date !== 'string' || !Number.isFinite(startMs(filters.date, '09:00')))) return [];
    const current = state || getInitialState(now);
    return services.map(function (s) { return serviceFor(s.id, current); }).filter(function (s) {
      if (!s.active) return false;
      if (selected(filters.category) && s.category !== filters.category) return false;
      if (selected(filters.species) && !s.species.includes(filters.species)) return false;
      if (selected(filters.zone) && s.zone !== filters.zone) return false;
      if (hasMax && s.price > Number(filters.maxPrice)) return false;
      if (query && !normalize([s.name, s.description, s.provider, s.zone].join(' ')).includes(query)) return false;
      if (hasDate && !slotsForDate(s.id, filters.date, current, now).some(function (slot) { return slot.available; })) return false;
      return true;
    });
  }
  function isBlocking(reservation, now) {
    return reservation.status === 'CONFIRMADA' ||
      (reservation.status === 'PENDIENTE' && Number(now) < reservation.expiresAt);
  }
  function slotReason(service, start, end, state, now, ignoreId) {
    if (!service || !service.active) return 'Este proveedor o servicio está suspendido y no recibe nuevas reservas.';
    if (!Number.isFinite(start) || !Number.isFinite(end)) return 'Selecciona una fecha y una hora válidas.';
    if (start - Number(now) < 24 * HOUR) return 'La solicitud debe hacerse con al menos 24 horas de anticipación.';
    const overlap = (state.reservations || []).some(function (r) {
      return r.id !== ignoreId && r.providerId === service.providerId && isBlocking(r, now) && start < r.end && end > r.start;
    });
    return overlap ? 'El proveedor ya tiene una solicitud pendiente o una reserva confirmada en este horario.' : '';
  }
  function slotsForDate(serviceId, date, state, now = Date.now()) {
    const service = serviceFor(serviceId, state);
    if (!service || !finiteNow(now) || !Number.isFinite(startMs(date, '09:00'))) return [];
    return SLOT_TIMES.map(function (time) {
      const start = startMs(date, time), end = start + Number(service.duration) * MINUTE;
      const reason = slotReason(service, start, end, state, now);
      return { time: time, start: start, end: end, available: !reason, reason: reason };
    });
  }
  function syncExpired(state, now = Date.now()) {
    if (!finiteNow(now)) return state;
    const expired = (state.reservations || []).filter(function (r) { return r.status === 'PENDIENTE' && Number(now) >= r.expiresAt; });
    if (!expired.length) return state;
    const expiredIds = new Set(expired.map(function (r) { return r.id; }));
    let next = Object.assign({}, state, { reservations: state.reservations.map(function (r) {
      return expiredIds.has(r.id) ? Object.assign({}, r, {
        status: 'VENCIDA', reason: 'El proveedor no respondió dentro de las 12 horas.', updatedAt: Number(now)
      }) : r;
    }) });
    expired.forEach(function (r) { next = withAudit(next, 'SOLICITUD_VENCIDA', r.id, 'Venció la solicitud de ' + r.serviceName + ' para ' + r.petName + '.', now); });
    return next;
  }
  function createReservation(state, input, now = Date.now()) {
    const current = syncExpired(state, now);
    if (!finiteNow(now)) return fail(current, 'No se pudo validar la hora actual.');
    input = input || {};
    const hasOperation = input.operationId !== undefined;
    let fingerprint;
    if (hasOperation) {
      if (typeof input.operationId !== 'string' || input.operationId.length > 128 ||
          !/^[A-Za-z0-9]/.test(input.operationId) || /[^A-Za-z0-9._:-]/.test(input.operationId)) {
        return fail(current, 'El identificador de la operación debe tener entre 1 y 128 caracteres y usar letras, números, puntos, guiones o dos puntos.');
      }
      // This is canonical local request data, not a security hash or a distributed lock.
      fingerprint = JSON.stringify([
        typeof input.serviceId === 'string' ? input.serviceId : null,
        typeof input.petId === 'string' ? input.petId : null,
        typeof input.date === 'string' ? input.date : null,
        typeof input.time === 'string' ? input.time : null,
        clean(input.notes), input.accepted === true
      ]);
      const existing = (current.reservations || []).find(function (r) { return r.operationId === input.operationId; });
      if (existing) {
        if (existing.requestFingerprint !== fingerprint) {
          return fail(current, 'Esta operación ya fue utilizada con otros datos. Inicia una nueva solicitud para modificarlos.');
        }
        return { ok: true, state: current, reservation: existing, error: '', reused: true };
      }
    }
    const service = serviceFor(input.serviceId, current);
    if (!service) return fail(current, 'Selecciona un servicio válido.');
    const pet = (current.pets || []).find(function (p) { return p.id === input.petId && !p.archived; });
    if (!pet) return fail(current, 'Selecciona una mascota activa.');
    if (!service.species.includes(pet.species) || !service.sizes.includes(pet.size)) {
      return fail(current, 'Este servicio no es compatible con la especie o el tamaño de tu mascota.');
    }
    if (input.accepted !== true) return fail(current, 'Debes aceptar las condiciones del servicio antes de enviar la solicitud.');
    if (!SLOT_TIMES.includes(input.time)) return fail(current, 'Selecciona uno de los horarios disponibles.');
    const start = startMs(input.date, input.time), end = start + Number(service.duration) * MINUTE;
    const reason = slotReason(service, start, end, current, now);
    if (reason) return fail(current, reason);
    const notes = clean(input.notes);
    if (notes.length > 1000) return fail(current, 'Las notas pueden tener hasta 1.000 caracteres.');
    const reservation = {
      id: id('r', now), serviceId: service.id, serviceName: service.name,
      price: service.price, duration: service.duration, provider: service.provider, providerId: service.providerId,
      conditions: copy(service.conditions),
      petId: pet.id, petName: pet.name, petSpecies: pet.species, petSize: pet.size,
      date: input.date, time: input.time, start: start, end: end,
      createdAt: Number(now), expiresAt: Number(now) + 12 * HOUR, updatedAt: Number(now),
      notes: notes, accepted: true, status: 'PENDIENTE', reason: ''
    };
    if (hasOperation) {
      reservation.operationId = input.operationId;
      reservation.requestFingerprint = fingerprint;
    }
    let next = Object.assign({}, current, { reservations: (current.reservations || []).concat(reservation) });
    next = withAudit(next, 'SOLICITUD_CREADA', reservation.id, 'Solicitud de ' + reservation.serviceName + ' para ' + reservation.petName + '.', now);
    return { ok: true, state: next, reservation: reservation, error: '', reused: false };
  }
  function updateReservation(state, reservation, changes, type, message, now, details = {}) {
    const updated = Object.assign({}, reservation, changes, { updatedAt: Number(now) });
    let next = Object.assign({}, state, { reservations: state.reservations.map(function (r) { return r.id === updated.id ? updated : r; }) });
    next = withAudit(next, type, reservation.id, message, now, details);
    return { ok: true, state: next, reservation: updated, error: '' };
  }
  function decideReservation(state, reservationId, decision, reason, now = Date.now()) {
    const current = syncExpired(state, now);
    if (!finiteNow(now)) return fail(current, 'No se pudo validar la hora actual.');
    const reservation = (current.reservations || []).find(function (r) { return r.id === reservationId; });
    if (!reservation) return fail(current, 'No se encontró la reserva.');
    if (TERMINAL.has(reservation.status)) return fail(current, 'Una reserva ' + reservation.status.toLowerCase() + ' no puede reabrirse ni cambiar de estado.');
    if (!['confirm', 'reject', 'complete'].includes(decision)) return fail(current, 'La acción solicitada no es válida.');
    reason = clean(reason);
    if (decision === 'complete') {
      if (reservation.status !== 'CONFIRMADA') return fail(current, 'Solo puedes finalizar una reserva confirmada.');
      if (Number(now) < reservation.end) return fail(current, 'El servicio solo puede marcarse como realizado cuando termine su horario.');
      return updateReservation(current, reservation, { status: 'REALIZADA', reason: reason, completedAt: Number(now) }, 'SERVICIO_REALIZADO', 'Se marcó como realizado el servicio para ' + reservation.petName + '.', now);
    }
    if (reservation.status !== 'PENDIENTE') return fail(current, 'Solo puedes confirmar o rechazar solicitudes pendientes.');
    if (Number(now) >= reservation.expiresAt) return fail(current, 'El plazo de 12 horas para responder ya venció.');
    if (decision === 'reject') {
      if (!reason) return fail(current, 'Indica el motivo del rechazo.');
      return updateReservation(current, reservation, { status: 'RECHAZADA', reason: reason }, 'SOLICITUD_RECHAZADA', 'Se rechazó la solicitud para ' + reservation.petName + ': ' + reason, now);
    }
    const provider = (current.providers || []).find(function (p) { return p.id === reservation.providerId; });
    if (!provider || provider.active === false) return fail(current, 'El proveedor está suspendido y no puede confirmar nuevas reservas.');
    const conflict = current.reservations.some(function (r) {
      return r.id !== reservation.id && r.providerId === reservation.providerId && isBlocking(r, now) && reservation.start < r.end && reservation.end > r.start;
    });
    if (conflict) return fail(current, 'El proveedor tiene otra solicitud o reserva que se cruza con este horario.');
    return updateReservation(current, reservation, { status: 'CONFIRMADA', reason: '' }, 'SOLICITUD_CONFIRMADA', 'Se confirmó el servicio para ' + reservation.petName + '.', now);
  }
  function cancelReservation(state, reservationId, reason, now = Date.now(), actor = { role: 'owner' }) {
    const current = syncExpired(state, now);
    if (!finiteNow(now)) return fail(current, 'No se pudo validar la hora actual.');
    const reservation = (current.reservations || []).find(function (r) { return r.id === reservationId; });
    if (!reservation) return fail(current, 'No se encontró la reserva.');
    if (!actor || typeof actor !== 'object' || Array.isArray(actor) || !['owner', 'provider'].includes(actor.role)) {
      return fail(current, 'Solo el propietario o el proveedor del servicio pueden cancelar esta reserva.');
    }
    if (actor.role === 'provider' && actor.providerId !== reservation.providerId) {
      return fail(current, 'El proveedor seleccionado no corresponde a esta reserva.');
    }
    if (!ACTIVE.has(reservation.status)) return fail(current, 'Solo puedes cancelar solicitudes pendientes o reservas confirmadas.');
    reason = clean(reason);
    if (!reason) return fail(current, 'Indica el motivo de la cancelación.');
    if (reservation.start - Number(now) < 2 * HOUR) return fail(current, 'La cancelación debe realizarse con al menos 2 horas de anticipación.');
    const actorLabel = actor.role === 'provider' ? 'proveedor (demo)' : 'propietario (demo)';
    return updateReservation(current, reservation, {
      status: 'CANCELADA', reason: reason, cancelledAt: Number(now), cancelledBy: actor.role, cancellationActor: actorLabel
    }, 'RESERVA_CANCELADA', 'Se canceló el servicio para ' + reservation.petName + ': ' + reason, now, {
      actor: actorLabel, actorRole: actor.role, actorProviderId: actor.role === 'provider' ? actor.providerId : null,
      previousStatus: reservation.status, newStatus: 'CANCELADA', reason: reason
    });
  }
  function savePet(state, input, now = Date.now()) {
    const current = syncExpired(state, now);
    input = input || {};
    const name = clean(input.name);
    if (!name || name.length > 60) return fail(current, 'Escribe un nombre de mascota de 1 a 60 caracteres.');
    if (!SPECIES.includes(input.species)) return fail(current, 'Selecciona Perro o Gato como especie.');
    if (!SIZES.includes(input.size)) return fail(current, 'Selecciona un tamaño válido para la mascota.');
    const previous = input.id ? (current.pets || []).find(function (p) { return p.id === input.id; }) : null;
    if (input.id && !previous) return fail(current, 'No se encontró la mascota.');
    if (previous && previous.archived) return fail(current, 'Esta mascota está archivada y no se puede editar.');
    const pet = Object.assign({}, previous || {}, {
      id: previous ? previous.id : id('pet', now), name: name, species: input.species, size: input.size,
      archived: false, updatedAt: Number(now)
    });
    let next = Object.assign({}, current, { pets: previous
      ? current.pets.map(function (p) { return p.id === pet.id ? pet : p; })
      : (current.pets || []).concat(pet) });
    next = withAudit(next, previous ? 'MASCOTA_ACTUALIZADA' : 'MASCOTA_CREADA', pet.id,
      (previous ? 'Se actualizó la ficha de ' : 'Se registró a ') + pet.name + '.', now);
    return { ok: true, state: next, pet: pet, error: '' };
  }
  function archivePet(state, petId, now = Date.now()) {
    const current = syncExpired(state, now);
    const pet = (current.pets || []).find(function (p) { return p.id === petId; });
    if (!pet || pet.archived) return fail(current, 'No se encontró una mascota activa con ese identificador.');
    const active = (current.reservations || []).some(function (r) { return r.petId === petId && ACTIVE.has(r.status) && r.end > Number(now); });
    if (active) return fail(current, 'No puedes archivar una mascota con una solicitud o reserva activa pendiente de finalizar.');
    const archived = Object.assign({}, pet, { archived: true, archivedAt: Number(now), updatedAt: Number(now) });
    let next = Object.assign({}, current, { pets: current.pets.map(function (p) { return p.id === petId ? archived : p; }) });
    next = withAudit(next, 'MASCOTA_ARCHIVADA', pet.id, 'Se archivó la ficha de ' + pet.name + '.', now);
    return { ok: true, state: next, pet: archived, error: '' };
  }
  function toggleProvider(state, providerId, now = Date.now(), reason = '') {
    const current = syncExpired(state, now);
    if (!finiteNow(now)) return fail(current, 'No se pudo validar la hora actual.');
    const provider = (current.providers || []).find(function (p) { return p.id === providerId; });
    if (!provider) return fail(current, 'No se encontró el proveedor.');
    const updated = Object.assign({}, provider, { active: provider.active === false });
    reason = clean(reason) || 'Proveedor suspendido por administración de la demostración.';
    let next = Object.assign({}, current, { providers: current.providers.map(function (p) { return p.id === providerId ? updated : p; }) });
    next = withAudit(next, updated.active ? 'PROVEEDOR_ACTIVADO' : 'PROVEEDOR_SUSPENDIDO', provider.id,
      (updated.active ? 'Se activó a ' : 'Se suspendió a ') + provider.name + (updated.active ? '.' : ': ' + reason), now,
      { actor: 'administrador (demo)', previousActive: provider.active !== false, newActive: updated.active, reason: updated.active ? '' : reason });
    // Suspension is a single in-memory update: pending requests are rejected,
    // while confirmed appointments remain visible for explicit follow-up.
    (current.reservations || []).filter(function (r) { return r.providerId === providerId; }).forEach(function (r) {
      if (!updated.active && r.status === 'PENDIENTE') {
        const rejected = Object.assign({}, r, { status: 'RECHAZADA', reason: reason, updatedAt: Number(now) });
        next = Object.assign({}, next, { reservations: next.reservations.map(function (item) { return item.id === r.id ? rejected : item; }) });
        next = withAudit(next, 'SOLICITUD_RECHAZADA', r.id,
          'La administración rechazó la solicitud para ' + r.petName + ': ' + reason, now,
          { actor: 'administrador (demo)', previousStatus: 'PENDIENTE', newStatus: 'RECHAZADA', reason: reason });
      } else if (!updated.active && r.status === 'CONFIRMADA') {
        const flagged = Object.assign({}, r, {
          providerSuspended: true, providerSuspensionReason: reason, providerSuspendedAt: Number(now), updatedAt: Number(now)
        });
        next = Object.assign({}, next, { reservations: next.reservations.map(function (item) { return item.id === r.id ? flagged : item; }) });
        next = withAudit(next, 'RESERVA_CON_ALERTA', r.id,
          'La reserva confirmada para ' + r.petName + ' se conserva y requiere seguimiento: ' + reason, now,
          { actor: 'administrador (demo)', previousStatus: 'CONFIRMADA', newStatus: 'CONFIRMADA', reason: reason });
      } else if (updated.active && r.providerSuspended) {
        const cleared = Object.assign({}, r, { providerSuspended: false, providerSuspensionReason: '', updatedAt: Number(now) });
        next = Object.assign({}, next, { reservations: next.reservations.map(function (item) { return item.id === r.id ? cleared : item; }) });
        next = withAudit(next, 'ALERTA_PROVEEDOR_RETIRADA', r.id,
          'Se retiró la alerta de suspensión de la reserva para ' + r.petName + ' al reactivar al proveedor.', now,
          { actor: 'administrador (demo)', previousStatus: r.status, newStatus: r.status });
      }
    });
    return { ok: true, state: next, provider: updated, error: '' };
  }

  return {
    services: services, pets: pets, getInitialState: getInitialState,
    dateBogota: dateBogota, startMs: startMs, serviceFor: serviceFor, filterServices: filterServices,
    slotsForDate: slotsForDate, createReservation: createReservation, decideReservation: decideReservation,
    cancelReservation: cancelReservation, syncExpired: syncExpired, savePet: savePet,
    archivePet: archivePet, toggleProvider: toggleProvider
  };
});

