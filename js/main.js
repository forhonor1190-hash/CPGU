/**
 * Точка входа приложения.
 */

import { MIN_QUERY_LENGTH } from './config.js';
import { DataLoader } from './data-loader.js';
import {
  renderMessage,
  renderSearchResults,
  updateDataStatus,
} from './render.js';
import { searchRegistries } from './search.js';

const searchForm = document.getElementById('search-form');
const searchInput = document.getElementById('search-input');
const resultsContainer = document.getElementById('results');
const dataStatus = document.getElementById('data-status');
const searchButton = document.getElementById('search-button');

const dataLoader = new DataLoader();

/** @type {string | null} */
let lastQuery = null;

/**
 * @param {string} query
 */
function performSearch(query) {
  const trimmed = query.trim();

  if (trimmed.length < MIN_QUERY_LENGTH) {
    renderMessage(
      resultsContainer,
      `Введите не менее ${MIN_QUERY_LENGTH} символов для поиска.`,
      'info'
    );
    return;
  }

  lastQuery = trimmed;

  if (!dataLoader.data) {
    renderMessage(resultsContainer, 'Данные ещё загружаются…', 'info');
    return;
  }

  const results = searchRegistries(trimmed, dataLoader.data);
  renderSearchResults(resultsContainer, results);
}

dataLoader.onDataUpdate((data) => {
  updateDataStatus(dataStatus, data.meta);

  if (lastQuery !== null) {
    performSearch(lastQuery);
  }
});

searchForm.addEventListener('submit', (event) => {
  event.preventDefault();
  performSearch(searchInput.value);
});

searchInput.addEventListener('input', () => {
  searchButton.disabled = searchInput.value.trim().length < MIN_QUERY_LENGTH;
});

async function init() {
  searchButton.disabled = true;
  renderMessage(resultsContainer, 'Загрузка данных реестров…', 'info');

  try {
    await dataLoader.load();
    renderMessage(
      resultsContainer,
      'Введите наименование лица или организации в поле поиска.',
      'info'
    );
    dataLoader.startPolling();
  } catch (error) {
    renderMessage(
      resultsContainer,
      `Ошибка загрузки данных: ${error.message}. Убедитесь, что выполнена конвертация data.xlsx и сайт открыт через локальный сервер.`,
      'error'
    );
  }
}

init();
