/**
 * Нормализация и поиск по реестрам.
 */

/**
 * @param {string} text
 * @returns {string}
 */
export function normalizeQuery(text) {
  return text.trim().replace(/\s+/g, ' ').toLocaleLowerCase('ru');
}

/**
 * @param {string} query
 * @param {string} searchText
 * @returns {boolean}
 */
export function matchesPartial(query, searchText) {
  if (!query || !searchText) return false;
  return searchText.includes(query);
}

/**
 * @param {string} query
 * @param {import('./config.js').RegistryData} data
 * @returns {{ terrorists: object[], foreignAgents: object[], undesirableOrgs: object[] }}
 */
export function searchRegistries(query, data) {
  const normalized = normalizeQuery(query);

  if (normalized.length < 1) {
    return { terrorists: [], foreignAgents: [], undesirableOrgs: [] };
  }

  const terrorists = (data.terrorists || []).filter((record) =>
    matchesPartial(normalized, record.searchText)
  );

  const foreignAgents = (data.foreignAgents || []).filter((record) =>
    matchesPartial(normalized, record.searchText)
  );

  const undesirableOrgs = (data.undesirableOrgs || []).filter((record) =>
    matchesPartial(normalized, record.searchText)
  );

  return { terrorists, foreignAgents, undesirableOrgs };
}

/**
 * @param {{ terrorists: object[], foreignAgents: object[], undesirableOrgs: object[] }} results
 * @returns {boolean}
 */
export function hasAnyResults(results) {
  return (
    results.terrorists.length > 0 ||
    results.foreignAgents.length > 0 ||
    results.undesirableOrgs.length > 0
  );
}
