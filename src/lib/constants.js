export const FIRST_BOOK_INDEX = 4;

export const PREVIEW_LANGUAGES = [
  { value: 'geo', label: 'GEO' },
  { value: 'eng', label: 'ENG' },
  { value: 'russian', label: 'RUS' },
  { value: 'ua', label: 'UA' },
  { value: 'fr', label: 'FR' },
  { value: 'gr', label: 'GR' },
  { value: 'tr', label: 'TR' },
  { value: 'es', label: 'SP' },
];

export const PROJECTOR_LANGUAGES = [
  {
    key: 'geo',
    apiCode: 'geo',
    label: 'Georgian',
    defaultVersion: 'ახალი გადამუშავებული გამოცემა 2015',
  },
  {
    key: 'eng',
    apiCode: 'eng',
    label: 'English',
    defaultVersion: 'NASB New American Standard Bible',
  },
  {
    key: 'rus',
    apiCode: 'russian',
    label: 'Russian',
    defaultVersion: 'Синодальный перевод',
  },
];

export const ENGLISH_BOOK_INDEXES = {
  48: 62, 49: 63, 50: 64, 51: 65, 52: 66, 53: 67, 54: 68,
  55: 48, 56: 49, 57: 50, 58: 51, 59: 52, 60: 53, 61: 54,
  62: 55, 63: 56, 64: 57, 65: 58, 66: 59, 67: 60, 68: 61,
};

const CANONICAL_BOOK_INDEXES = Object.fromEntries(
  Object.entries(ENGLISH_BOOK_INDEXES).map(([geo, eng]) => [eng, Number(geo)]),
);

export const LAST_BOOK_INDEX = 69;

const ENGLISH_DATA_ORDER_LANGUAGES = new Set(['eng', 'fr', 'tr', 'es', 'gr']);
const ENGLISH_NAME_ORDER_LANGUAGES = new Set(['eng', 'fr', 'tr', 'es', 'gr', 'ua']);
const NAME_LIST_OFFSETS = { gr: 1 };

const toEnglishOrder = (bookIndex) => ENGLISH_BOOK_INDEXES[bookIndex] ?? bookIndex;
const fromEnglishOrder = (listIndex) => CANONICAL_BOOK_INDEXES[listIndex] ?? listIndex;

export const mapBookIndexForLanguage = (bookIndex, apiCode) =>
  ENGLISH_DATA_ORDER_LANGUAGES.has(apiCode) ? toEnglishOrder(bookIndex) : bookIndex;

export const canonicalBookIndex = (listIndex, apiCode) =>
  ENGLISH_DATA_ORDER_LANGUAGES.has(apiCode) ? fromEnglishOrder(listIndex) : listIndex;

const nameListPosition = (bookIndex, apiCode) =>
  ENGLISH_NAME_ORDER_LANGUAGES.has(apiCode) ? toEnglishOrder(bookIndex) : bookIndex;

const bookAtNamePosition = (position, apiCode) =>
  ENGLISH_NAME_ORDER_LANGUAGES.has(apiCode) ? fromEnglishOrder(position) : position;

export const bookNameForLanguage = (books, bookIndex, apiCode) =>
  books?.[nameListPosition(bookIndex, apiCode) + (NAME_LIST_OFFSETS[apiCode] ?? 0) - 1] ?? '';

export const bookListForLanguage = (books, apiCode) => {
  if (!books?.length) return [];
  const offset = NAME_LIST_OFFSETS[apiCode] ?? 0;
  return Array.from({ length: LAST_BOOK_INDEX - FIRST_BOOK_INDEX + 1 }, (_, i) => {
    const position = FIRST_BOOK_INDEX + i;
    return {
      bookIndex: bookAtNamePosition(position, apiCode),
      name: books[position + offset - 1] ?? '',
    };
  }).filter((book) => book.name);
};

export const PROJECTOR_FONTS = ['Banner', 'Valera', 'Mouldy', 'Oswald'];

export const TEXT_COLORS = [
  { value: '#f4f4f4', label: 'White' },
  { value: '#000000', label: 'Black' },
  { value: '#2196f3', label: 'Blue' },
  { value: '#edc612', label: 'Yellow' },
  { value: '#31a24c', label: 'Green' },
  { value: '#ea1f36', label: 'Red' },
];

export const STROKE_COLORS = [
  { value: '#f4f4f4', label: 'White' },
  { value: '#000000', label: 'Black' },
];

export const BACKGROUNDS = Array.from({ length: 20 }, (_, i) => `/backgrounds/${i + 1}.jpeg`);

export const DEFAULT_BACKGROUND = '/backgrounds/16.jpeg';

export const EMPTY_DISPLAY = {
  book: null,
  bookIndex: null,
  language: null,
  chapter: null,
  verse: null,
  till: null,
  verses: null,
};

export const DEFAULT_PROJECTOR_STYLE = {
  font: 'Banner',
  textColor: '#f4f4f4',
  textAlign: 'left',
  strokeColor: '',
  strokeWidth: 0,
  autoFit: true,
  fontSize: 6,
  background: DEFAULT_BACKGROUND,
};
