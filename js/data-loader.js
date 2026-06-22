/**
 * Загрузка данных с обходом кэша и автоматическим обновлением.
 */

import { DATA_PATHS, DATA_POLL_INTERVAL_MS } from './config.js';

/**
 * @param {string} url
 * @returns {Promise<Response>}
 */
async function fetchNoCache(url) {
  const separator = url.includes('?') ? '&' : '?';
  const cacheBuster = `${separator}_=${Date.now()}`;
  return fetch(`${url}${cacheBuster}`, {
    cache: 'no-store',
    headers: {
      'Cache-Control': 'no-cache, no-store, must-revalidate',
      Pragma: 'no-cache',
    },
  });
}

/**
 * @typedef {object} RegistryData
 * @property {object} meta
 * @property {object[]} terrorists
 * @property {object[]} foreignAgents
 * @property {object[]} undesirableOrgs
 */

export class DataLoader {
  /** @type {RegistryData | null} */
  #data = null;

  /** @type {string | null} */
  #currentVersion = null;

  /** @type {number | null} */
  #pollTimer = null;

  /** @type {((data: RegistryData) => void) | null} */
  #onUpdate = null;

  /**
   * @returns {RegistryData | null}
   */
  get data() {
    return this.#data;
  }

  /**
   * @param {(data: RegistryData) => void} callback
   */
  onDataUpdate(callback) {
    this.#onUpdate = callback;
  }

  /**
   * @returns {Promise<RegistryData>}
   */
  async load() {
    const response = await fetchNoCache(DATA_PATHS.registries);
    if (!response.ok) {
      throw new Error(`Не удалось загрузить данные (${response.status})`);
    }

    const data = await response.json();
    this.#applyData(data);
    return data;
  }

  /**
   * @param {RegistryData} data
   */
  #applyData(data) {
    const version = data?.meta?.dataVersion ?? null;
    const isUpdate = this.#currentVersion !== null && version !== this.#currentVersion;
    this.#data = data;
    this.#currentVersion = version;

    if (this.#onUpdate) {
      this.#onUpdate(data);
    }

    return isUpdate;
  }

  /**
   * Проверка наличия новой версии данных без полной перезагрузки страницы.
   */
  async checkForUpdates() {
    try {
      const response = await fetchNoCache(DATA_PATHS.version);
      if (!response.ok) return false;

      const versionInfo = await response.json();
      const remoteVersion = versionInfo?.dataVersion;

      if (remoteVersion && remoteVersion !== this.#currentVersion) {
        await this.load();
        return true;
      }
    } catch {
      /* тихая ошибка при фоновой проверке */
    }
    return false;
  }

  startPolling() {
    this.stopPolling();
    this.#pollTimer = window.setInterval(() => {
      this.checkForUpdates();
    }, DATA_POLL_INTERVAL_MS);
  }

  stopPolling() {
    if (this.#pollTimer !== null) {
      clearInterval(this.#pollTimer);
      this.#pollTimer = null;
    }
  }
}
