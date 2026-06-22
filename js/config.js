/**
 * Конфигурация реестров и меток полей.
 */

export const REGISTRY = {
  TERRORISTS: {
    id: 'terrorists',
    title: 'Перечень террористов и экстремистов (*террористы)',
    noDataText: 'нет сведений',
  },
  FOREIGN_AGENTS: {
    id: 'foreignAgents',
    title: 'Реестр иностранных агентов',
    noDataText: 'нет сведений',
    fields: [
      { key: 'num', label: '№ п/п' },
      { key: 'name', label: 'Полное наименование / ФИО' },
      { key: 'birthDate', label: 'Дата рождения' },
      { key: 'inn', label: 'ИНН' },
      { key: 'ogrn', label: 'ОГРН' },
      { key: 'snils', label: 'СНИЛС' },
      {
        key: 'inclusionDate',
        label: 'Дата принятия Минюстом России решения о включении в реестр',
      },
      {
        key: 'exclusionDate',
        label:
          'Дата принятия Минюстом России решения об исключении из реестра (при наличии)',
      },
      {
        key: 'domain',
        label: 'Доменное имя информационного ресурса (при наличии)',
      },
      {
        key: 'participants',
        label: 'Полное наименование или ФИО участников',
      },
      { key: 'address', label: 'Адрес (место нахождения)' },
    ],
  },
  UNDESIRABLE: {
    id: 'undesirableOrgs',
    title:
      'Реестр иностранных и международных организаций, деятельность которых признана нежелательной на территории Российской Федерации',
    noDataText: 'нет сведений',
    fields: [
      { key: 'num', label: '№ п/п' },
      {
        key: 'inclusionDate',
        label: 'Дата распоряжения Минюста России о включении в перечень',
      },
      {
        key: 'orderNumber',
        label: 'Номер распоряжения Минюста России о включении в перечень',
      },
      { key: 'orgName', label: 'Наименование организации' },
    ],
  },
};

/** Порядок отображения реестров в результатах */
export const REGISTRY_ORDER = [
  REGISTRY.TERRORISTS,
  REGISTRY.FOREIGN_AGENTS,
  REGISTRY.UNDESIRABLE,
];

/** Пути к данным (относительно корня сайта) */
export const DATA_PATHS = {
  registries: 'data/registries.json',
  version: 'data/version.json',
};

/** Интервал проверки обновления данных (мс) */
export const DATA_POLL_INTERVAL_MS = 60_000;

/** Минимальная длина поискового запроса */
export const MIN_QUERY_LENGTH = 2;
