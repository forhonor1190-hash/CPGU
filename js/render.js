/**
 * Форматирование и отображение результатов поиска.
 */

import { REGISTRY, REGISTRY_ORDER } from './config.js';

const EMPTY_VALUE = 'нет';

/**
 * @param {string} value
 * @returns {string}
 */
export function formatCellValue(value) {
  if (value === null || value === undefined || String(value).trim() === '') {
    return EMPTY_VALUE;
  }
  return String(value).trim();
}

/**
 * @param {HTMLElement} container
 * @param {string} label
 * @param {string} value
 */
function appendFieldRow(container, label, value) {
  const row = document.createElement('div');
  row.className = 'result-field';

  const labelEl = document.createElement('span');
  labelEl.className = 'result-field__label';
  labelEl.textContent = `${label}: `;

  const valueEl = document.createElement('span');
  valueEl.className = 'result-field__value';
  valueEl.textContent = formatCellValue(value);

  row.appendChild(labelEl);
  row.appendChild(valueEl);
  container.appendChild(row);
}

/**
 * @param {HTMLElement} parent
 * @param {object} record
 */
function renderTerroristRecord(parent, record) {
  const block = document.createElement('div');
  block.className = 'result-record';
  const text = document.createElement('p');
  text.className = 'result-record__text';
  text.textContent = record.text;
  block.appendChild(text);
  parent.appendChild(block);
}

/**
 * @param {HTMLElement} parent
 * @param {object} record
 * @param {{ key: string, label: string }[]} fieldDefs
 */
function renderFieldsRecord(parent, record, fieldDefs) {
  const block = document.createElement('div');
  block.className = 'result-record';

  for (const { key, label } of fieldDefs) {
    appendFieldRow(block, label, record.fields[key]);
  }

  parent.appendChild(block);
}

/**
 * @param {HTMLElement} container
 * @param {{ terrorists: object[], foreignAgents: object[], undesirableOrgs: object[] }} results
 */
export function renderSearchResults(container, results) {
  container.innerHTML = '';

  for (const registry of REGISTRY_ORDER) {
    const section = document.createElement('section');
    section.className = 'result-section';

    const title = document.createElement('h2');
    title.className = 'result-section__title';
    title.textContent = `${registry.title}:`;
    section.appendChild(title);

    const body = document.createElement('div');
    body.className = 'result-section__body';

    let records = [];
    if (registry.id === 'terrorists') records = results.terrorists;
    else if (registry.id === 'foreignAgents') records = results.foreignAgents;
    else records = results.undesirableOrgs;

    if (records.length === 0) {
      const noData = document.createElement('p');
      noData.className = 'result-section__no-data';
      noData.textContent = registry.noDataText;
      body.appendChild(noData);
    } else if (registry.id === 'terrorists') {
      for (const record of records) {
        renderTerroristRecord(body, record);
      }
    } else {
      for (const record of records) {
        renderFieldsRecord(body, record, registry.fields);
        if (records.length > 1) {
          const divider = document.createElement('hr');
          divider.className = 'result-record__divider';
          body.appendChild(divider);
        }
      }
      const lastDivider = body.querySelector('.result-record__divider:last-child');
      if (lastDivider) lastDivider.remove();
    }

    section.appendChild(body);
    container.appendChild(section);
  }
}

/**
 * @param {HTMLElement} container
 * @param {string} message
 * @param {'info'|'error'} type
 */
export function renderMessage(container, message, type = 'info') {
  container.innerHTML = '';
  const el = document.createElement('p');
  el.className = `result-message result-message--${type}`;
  el.textContent = message;
  container.appendChild(el);
}

/**
 * @param {HTMLElement} element
 * @param {{ generatedAt: string, counts: object }} meta
 */
export function updateDataStatus(element, meta) {
  if (!meta) {
    element.textContent = '';
    return;
  }

  const date = new Date(meta.generatedAt);
  const formatted = date.toLocaleString('ru-RU', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });

  const counts = meta.counts || {};
  element.textContent =
    `Данные обновлены: ${formatted} · ` +
    `записей: ${counts.terrorists ?? '—'} / ${counts.foreignAgents ?? '—'} / ${counts.undesirableOrgs ?? '—'}`;
}
