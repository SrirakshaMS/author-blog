/**
 * Backward-compatible books schema:
 * { id, title, genre, year, publishedDate, publisher, pages, isbn, image, purchaseUrl, excerpt, body: [], comments: [], en: {} }
 * Kannada lives at the root; optional English overrides live inside `en: {}`.
 * Only verified flagship data is included here — no fabricated excerpts or comments.
 */

import { ROAD_TO_LONDON } from './site.js';

export const books = [
  {
    id: ROAD_TO_LONDON.id,
    title: ROAD_TO_LONDON.fullTitle,
    genre: 'ಪ್ರವಾಸ ಕಥನ',
    year: ROAD_TO_LONDON.year,
    publishedDate: '14 ಆಗಸ್ಟ್ 2025',
    publisher: ROAD_TO_LONDON.publisher,
    pages: ROAD_TO_LONDON.pages,
    isbn: ROAD_TO_LONDON.isbn,
    image: ROAD_TO_LONDON.coverPath,
    purchaseUrl: ROAD_TO_LONDON.amazonUrl,
    excerpt:
      'ಬೆಂಗಳೂರಿನಿಂದ ಲಂಡನ್‌ಗೆ — 75 ದಿನಗಳು, 19,354 ಕಿಲೋಮೀಟರ್, 20 ದೇಶಗಳ ದೃಢೀಕೃತ ರಸ್ತೆ ಪ್ರವಾಸ ಕಥನ. ಲೇಖಕರು: Sreenivasa MG Panibhate (ಮುಖಪುಟದ ಹೆಸರು: Sreenivasa M.G.).',
    body: [],
    comments: [],
    en: {
      title: ROAD_TO_LONDON.fullTitle,
      genre: 'Travelogue',
      publishedDate: ROAD_TO_LONDON.publishedDate,
      excerpt:
        'Bengaluru to London — a verified overland travelogue spanning 75 days, 19,354 kilometres, and 20 countries, driven in a white Volkswagen Tiguan SUV. Authored by Sreenivasa MG Panibhate (cover credit: Sreenivasa M.G.).',
    },
  },
];
