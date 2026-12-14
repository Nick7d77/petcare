(function (root, factory) {
  'use strict';
  const api = factory();
  if (typeof module === 'object' && module.exports) module.exports = api;
  if (root) root.PetCareKanban = api;
  if (root && root.document) {
    if (root.document.readyState === 'loading') {
      root.document.addEventListener('DOMContentLoaded', function () { api.mount(root.document, root); });
    } else api.mount(root.document, root);
  }
})(typeof globalThis !== 'undefined' ? globalThis : this, function () {
  'use strict';

  const STORAGE_KEY = 'petcare-kanban-v1';
  const TOTAL_WIP_LIMIT = 2;
  const ISSUE_BASE = 'https://github.com/nick7d77/petcare/issues/';
  const COLUMNS = Object.freeze([
    Object.freeze({ id: 'todo', label: 'Por hacer', hint: 'Trabajo identificado', limit: null }),
    Object.freeze({ id: 'ready', label: 'Lista', hint: 'Preparada para iniciar', limit: null }),
    Object.freeze({ id: 'doing', label: 'En desarrollo', hint: 'WIP máximo: 1', limit: 1 }),
    Object.freeze({ id: 'review', label: 'Verificación', hint: 'WIP máximo: 1', limit: 1 }),
    Object.freeze({ id: 'done', label: 'Hecho', hint: 'Verificación y evidencia completas', limit: null })
  ]);
  const ITEMS = Object.freeze([
    Object.freeze({ id: 1, story: 'HU07', kind: 'Técnica', title: 'Filtrar por fecha disponible', description: 'Ayudar a encontrar servicios que tengan un horario disponible en la fecha seleccionada.', criterion: 'El filtro respeta la fecha y muestra un resultado vacío comprensible cuando no hay disponibilidad.' }),
    Object.freeze({ id: 2, story: 'HU09', kind: 'Técnica', title: 'Recuperar la solicitud al reintentar', description: 'Conservar el resultado de una solicitud cuando se repite la confirmación.', criterion: 'Un reintento de la misma operación recupera la solicitud existente y comunica su resultado.' }),
    Object.freeze({ id: 3, story: 'HU12', kind: 'Técnica', title: 'Cancelar desde el proveedor', description: 'Permitir que el proveedor gestione una cancelación con una razón visible y trazable.', criterion: 'La cancelación aplica las reglas del proyecto y el propietario puede consultar su motivo.' }),
    Object.freeze({ id: 4, story: 'Gestión', kind: 'Técnica', title: 'Visualizar el flujo y sus evidencias', description: 'Practicar los límites de WIP y enlazar las incidencias del proyecto desde un tablero accesible.', criterion: 'Los límites se cumplen, el bloqueo sigue contando y los controles funcionan con teclado.' }),
    Object.freeze({ id: 5, story: 'Validación', kind: 'Con personas', title: 'Realizar pruebas con usuarios', description: 'Observar tareas del MVP con personas del perfil objetivo y registrar sus dificultades.', criterion: 'Hay registros reales de participantes, tareas, observaciones y mejoras; una prueba técnica no los reemplaza.' }),
    Object.freeze({ id: 6, story: 'Colaboración', kind: 'Con personas', title: 'Registrar reuniones del equipo', description: 'Revisar el trabajo activo, los bloqueos y las siguientes acciones con el equipo.', criterion: 'Hay actas de reuniones realizadas con fecha, asistentes reales, decisiones y tarjetas relacionadas.' })
  ]);
  // Editable seed, not a record of past transitions. The release owner may update
  // these statuses only after checking the corresponding evidence in GitHub.
  const INITIAL_STATUSES = Object.freeze({ 1: 'done', 2: 'done', 3: 'done', 4: 'done', 5: 'todo', 6: 'todo' });

  function initialState() {
    return { version: 1, items: ITEMS.map(function (item) {
      return { id: item.id, status: INITIAL_STATUSES[item.id], blocked: false, blockReason: '' };
    }) };
  }
  function isActive(status) { return status === 'doing' || status === 'review'; }
  function columnFor(status) { return COLUMNS.find(function (column) { return column.id === status; }); }
  function counts(state) {
    const result = { byStatus: { todo: 0, ready: 0, doing: 0, review: 0, done: 0 }, active: 0, blocked: 0 };
    if (!state || !Array.isArray(state.items)) return result;
    state.items.forEach(function (item) {
      if (item && Object.prototype.hasOwnProperty.call(result.byStatus, item.status)) {
        result.byStatus[item.status]++;
        if (isActive(item.status)) {
          result.active++;
          if (item.blocked === true) result.blocked++;
        }
      }
    });
    return result;
  }
  function validateState(state) {
    if (!state || typeof state !== 'object' || state.version !== 1 || !Array.isArray(state.items) || state.items.length !== ITEMS.length) {
      return { ok: false, error: 'El estado del tablero no tiene el formato esperado.' };
    }
    const seen = new Set();
    for (const item of state.items) {
      if (!item || !Number.isInteger(item.id) || !ITEMS.some(function (known) { return known.id === item.id; }) || seen.has(item.id)) {
        return { ok: false, error: 'El tablero contiene una tarjeta desconocida o repetida.' };
      }
      seen.add(item.id);
      if (!columnFor(item.status) || typeof item.blocked !== 'boolean' || typeof item.blockReason !== 'string' || item.blockReason.length > 240) {
        return { ok: false, error: 'Una tarjeta contiene un estado o un bloqueo inválido.' };
      }
      if (item.blocked && (!isActive(item.status) || item.blockReason.trim().length < 3)) {
        return { ok: false, error: 'Un bloqueo debe pertenecer a trabajo activo y tener una razón de al menos 3 caracteres.' };
      }
      if (!item.blocked && item.blockReason !== '') {
        return { ok: false, error: 'Una tarjeta sin bloqueo no debe conservar una razón de bloqueo.' };
      }
    }
    const current = counts(state);
    if (current.active > TOTAL_WIP_LIMIT) return { ok: false, error: 'El WIP total no puede superar 2 tarjetas.' };
    for (const column of COLUMNS) {
      if (column.limit !== null && current.byStatus[column.id] > column.limit) {
        return { ok: false, error: '«' + column.label + '» tiene un límite WIP de ' + column.limit + '. Libera su plaza antes de mover otra tarjeta.' };
      }
    }
    return { ok: true, error: '' };
  }
  function failure(state, error) { return { ok: false, state: state, error: error }; }
  function moveItem(state, id, status) {
    const valid = validateState(state);
    if (!valid.ok) return failure(state, valid.error);
    const previous = state.items.find(function (item) { return item.id === id; });
    if (!previous) return failure(state, 'No se encontró la tarjeta seleccionada.');
    if (!columnFor(status)) return failure(state, 'Selecciona uno de los cinco estados del tablero.');
    if (previous.status === status) return failure(state, 'La tarjeta ya está en «' + columnFor(status).label + '». Selecciona otro estado.');
    if (previous.blocked) return failure(state, 'La tarjeta está bloqueada. Resuelve y retira el bloqueo antes de moverla; sigue ocupando WIP.');
    const next = { version: 1, items: state.items.map(function (item) {
      return Object.assign({}, item, item.id === id ? { status: status } : {});
    }) };
    const nextValid = validateState(next);
    if (!nextValid.ok) return failure(state, nextValid.error);
    return { ok: true, state: next, error: '' };
  }
  function setBlocked(state, id, blocked, reason) {
    const valid = validateState(state);
    if (!valid.ok) return failure(state, valid.error);
    const previous = state.items.find(function (item) { return item.id === id; });
    if (!previous) return failure(state, 'No se encontró la tarjeta seleccionada.');
    if (typeof blocked !== 'boolean') return failure(state, 'Indica si la tarjeta está bloqueada.');
    if (!isActive(previous.status)) return failure(state, 'Solo se puede marcar un bloqueo en «En desarrollo» o «Verificación».');
    const cleanReason = typeof reason === 'string' ? reason.trim() : '';
    if (blocked && (cleanReason.length < 3 || cleanReason.length > 240)) {
      return failure(state, 'Escribe una razón de bloqueo de entre 3 y 240 caracteres.');
    }
    const next = { version: 1, items: state.items.map(function (item) {
      return Object.assign({}, item, item.id === id ? { blocked: blocked, blockReason: blocked ? cleanReason : '' } : {});
    }) };
    return { ok: true, state: next, error: '' };
  }

  function mount(doc, win) {
    const board = doc.getElementById('kanban-board');
    if (!board || board.dataset.mounted === 'true') return;
    board.dataset.mounted = 'true';
    const statusNode = doc.getElementById('kanban-status');
    const storageNode = doc.getElementById('kanban-storage');
    let state = initialState();
    let storageWarning = '';
    function element(tag, className, text) {
      const node = doc.createElement(tag);
      if (className) node.className = className;
      if (text !== undefined) node.textContent = text;
      return node;
    }
    function announce(message, error) {
      statusNode.textContent = message;
      statusNode.dataset.level = error ? 'error' : 'info';
    }
    function showStorage(message) {
      storageNode.textContent = message;
      storageNode.hidden = !message;
    }
    function load() {
      try {
        const stored = win.localStorage.getItem(STORAGE_KEY);
        if (!stored) return initialState();
        const parsed = JSON.parse(stored);
        if (validateState(parsed).ok) return parsed;
        storageWarning = 'El estado guardado no es válido. Se muestra la semilla inicial; tu próximo cambio guardará una nueva simulación local.';
      } catch (error) {
        storageWarning = 'No se pudo leer el almacenamiento local. Puedes practicar en esta página; los cambios podrían perderse al cerrarla.';
      }
      return initialState();
    }
    function persist() {
      try {
        win.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
        storageWarning = '';
      } catch (error) {
        storageWarning = 'El navegador no pudo guardar este cambio. Se conserva en esta página, pero puede perderse al recargarla.';
      }
      showStorage(storageWarning);
    }
    function focusControl(id) {
      const control = doc.getElementById(id);
      if (control) control.focus();
    }
    function renderCard(item) {
      const data = ITEMS.find(function (known) { return known.id === item.id; });
      const li = element('li');
      const article = element('article', 'kanban-card' + (item.blocked ? ' is-blocked' : ''));
      article.setAttribute('aria-labelledby', 'card-title-' + item.id);
      const meta = element('div', 'kanban-card-meta');
      const issue = element('a', '', '#' + item.id + ' · ' + data.story);
      issue.href = ISSUE_BASE + item.id;
      issue.setAttribute('aria-label', 'Abrir incidencia ' + item.id + ' en GitHub: ' + data.title);
      meta.append(issue, element('span', 'kanban-kind', data.kind));
      const title = element('h4', '', data.title);
      title.id = 'card-title-' + item.id;
      const description = element('p', 'kanban-card-description', data.description);
      const criterion = element('p', 'kanban-card-criterion');
      criterion.append(element('strong', '', 'Criterio de aceptación'), doc.createTextNode(data.criterion));
      article.append(meta, title, description, criterion);
      if (item.blocked) {
        const notice = element('p', 'kanban-blocked-notice');
        notice.append(element('strong', '', 'Bloqueada · sigue contando en WIP'), doc.createTextNode(item.blockReason));
        article.append(notice);
      }
      const form = element('form', 'kanban-move');
      const label = element('label', '', 'Mover a');
      label.htmlFor = 'state-' + item.id;
      const select = element('select');
      select.id = 'state-' + item.id;
      select.name = 'status';
      select.setAttribute('aria-label', 'Nuevo estado de la tarjeta ' + item.id + ': ' + data.title);
      select.setAttribute('aria-describedby', 'card-error-' + item.id);
      COLUMNS.forEach(function (column) {
        const option = element('option', '', column.label);
        option.value = column.id;
        option.selected = item.status === column.id;
        select.append(option);
      });
      const submit = element('button', 'button button-small', 'Mover tarjeta');
      submit.type = 'submit';
      submit.id = 'move-' + item.id;
      submit.setAttribute('aria-label', 'Mover tarjeta ' + item.id + ': ' + data.title);
      const errorNode = element('p', 'kanban-error');
      errorNode.id = 'card-error-' + item.id;
      form.append(label, select, submit, errorNode);
      form.addEventListener('submit', function (event) {
        event.preventDefault();
        const result = moveItem(state, item.id, select.value);
        if (!result.ok) {
          errorNode.textContent = result.error;
          select.setAttribute('aria-invalid', 'true');
          announce('No se movió la tarjeta #' + item.id + '. ' + result.error, true);
          return;
        }
        state = result.state;
        persist();
        render();
        announce('Tarjeta #' + item.id + ' movida a «' + columnFor(select.value).label + '». Cambio local; GitHub no se modifica.', false);
        focusControl('move-' + item.id);
      });
      select.addEventListener('change', function () {
        select.removeAttribute('aria-invalid');
        errorNode.textContent = '';
      });
      article.append(form);
      if (isActive(item.status)) {
        if (item.blocked) {
          const unblock = element('button', 'button button-small button-outline', 'Retirar bloqueo');
          unblock.type = 'button';
          unblock.id = 'unblock-' + item.id;
          unblock.style.marginTop = '12px';
          unblock.setAttribute('aria-label', 'Retirar bloqueo de la tarjeta ' + item.id);
          unblock.addEventListener('click', function () {
            const result = setBlocked(state, item.id, false, '');
            if (!result.ok) { announce(result.error, true); return; }
            state = result.state;
            persist();
            render();
            announce('Se retiró el bloqueo de la tarjeta #' + item.id + '. Sigue en «' + columnFor(item.status).label + '» y ocupa WIP.', false);
            focusControl('move-' + item.id);
          });
          article.append(unblock);
        } else {
          const details = element('details', 'kanban-block-details');
          details.append(element('summary', '', 'Marcar un bloqueo'));
          const blockForm = element('form', 'kanban-block-form');
          const blockLabel = element('label', '', '¿Qué impide avanzar?');
          blockLabel.htmlFor = 'block-' + item.id;
          const reason = element('textarea');
          reason.id = 'block-' + item.id;
          reason.name = 'blockReason';
          reason.maxLength = 240;
          reason.minLength = 3;
          reason.required = true;
          reason.setAttribute('aria-describedby', 'block-help-' + item.id + ' block-error-' + item.id);
          const help = element('p', 'small', 'De 3 a 240 caracteres. La tarjeta seguirá ocupando WIP.');
          help.id = 'block-help-' + item.id;
          const blockButton = element('button', 'button button-small button-outline', 'Guardar bloqueo');
          blockButton.type = 'submit';
          const blockError = element('p', 'kanban-error');
          blockError.id = 'block-error-' + item.id;
          blockForm.append(blockLabel, reason, help, blockButton, blockError);
          blockForm.addEventListener('submit', function (event) {
            event.preventDefault();
            const result = setBlocked(state, item.id, true, reason.value);
            if (!result.ok) {
              blockError.textContent = result.error;
              reason.setAttribute('aria-invalid', 'true');
              announce('No se pudo guardar el bloqueo de la tarjeta #' + item.id + '. ' + result.error, true);
              return;
            }
            state = result.state;
            persist();
            render();
            announce('Tarjeta #' + item.id + ' bloqueada. Continúa contando dentro del límite WIP.', false);
            focusControl('unblock-' + item.id);
          });
          details.append(blockForm);
          article.append(details);
        }
      }
      li.append(article);
      return li;
    }
    function render() {
      const current = counts(state);
      const fragment = doc.createDocumentFragment();
      COLUMNS.forEach(function (column) {
        const section = element('section', 'kanban-column');
        section.dataset.column = column.id;
        section.setAttribute('aria-labelledby', 'column-' + column.id);
        const heading = element('div', 'kanban-column-head');
        const title = element('h3');
        title.id = 'column-' + column.id;
        const count = element('span', 'kanban-column-count', String(current.byStatus[column.id]));
        count.setAttribute('aria-label', current.byStatus[column.id] + (current.byStatus[column.id] === 1 ? ' tarjeta' : ' tarjetas'));
        title.append(doc.createTextNode(column.label), count);
        heading.append(title, element('p', '', column.hint));
        section.append(heading);
        const items = state.items.filter(function (item) { return item.status === column.id; });
        if (items.length) {
          const list = element('ul', 'kanban-cards');
          items.forEach(function (item) { list.append(renderCard(item)); });
          section.append(list);
        } else section.append(element('p', 'kanban-empty', 'Sin tarjetas en este estado.'));
        fragment.append(section);
      });
      board.replaceChildren(fragment);
      doc.getElementById('wip-total').textContent = current.active + ' / ' + TOTAL_WIP_LIMIT;
    }
    state = load();
    render();
    showStorage(storageWarning);
    announce('Seis tarjetas disponibles. Los límites y movimientos se aplican únicamente a esta simulación local.', false);
    doc.getElementById('kanban-reset').addEventListener('click', function () {
      if (!win.confirm('¿Restablecer las seis tarjetas iniciales? Se reemplazará únicamente el tablero Kanban local. Las reservas de PetCare y GitHub no cambian.')) return;
      state = initialState();
      persist();
      render();
      announce('Se restablecieron las tarjetas iniciales de la simulación local.', false);
    });
    win.addEventListener('storage', function (event) {
      if (event.key !== STORAGE_KEY) return;
      storageWarning = '';
      state = load();
      render();
      showStorage(storageWarning);
      announce('Otra pestaña actualizó este tablero en el mismo navegador. GitHub no se modifica.', false);
    });
  }

  return Object.freeze({ STORAGE_KEY: STORAGE_KEY, TOTAL_WIP_LIMIT: TOTAL_WIP_LIMIT, COLUMNS: COLUMNS, ITEMS: ITEMS,
    initialState: initialState, validateState: validateState, counts: counts, moveItem: moveItem, setBlocked: setBlocked, mount: mount });
});
