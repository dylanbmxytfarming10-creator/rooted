/**
 * Bible API Service
 * Uses faith.tools Free Use Bible API
 * Documentation: https://bible.helloao.org/api/
 */

const BIBLE_API_BASE = 'https://bible.helloao.org/api';

// Cache for API responses
const cache = new Map<string, any>();
const CACHE_DURATION = 1000 * 60 * 60; // 1 hour

interface BibleVersion {
    id: string;
    name: string;
    abbreviation: string;
    language: string;
}

interface BibleVerse {
    book: string;
    chapter: number;
    verse: number;
    text: string;
}

interface BibleChapter {
    reference: string;
    verses: BibleVerse[];
    version: string;
}

/**
 * Get available Bible versions
 */
export async function getBibleVersions(): Promise<BibleVersion[]> {
    const cacheKey = 'bible-versions';

    if (cache.has(cacheKey)) {
        const cached = cache.get(cacheKey);
        if (Date.now() - cached.timestamp < CACHE_DURATION) {
            return cached.data;
        }
    }

    try {
        const response = await fetch(`${BIBLE_API_BASE}/versions.json`);

        if (!response.ok) {
            throw new Error(`Failed to fetch versions: ${response.statusText}`);
        }

        const data = await response.json();

        cache.set(cacheKey, {
            data,
            timestamp: Date.now(),
        });

        return data;
    } catch (error) {
        console.error('Error fetching Bible versions:', error);
        // Return default versions if API fails
        return [
            { id: 'WEB', name: 'World English Bible', abbreviation: 'WEB', language: 'en' },
            { id: 'KJV', name: 'King James Version', abbreviation: 'KJV', language: 'en' },
        ];
    }
}

/**
 * Get a Bible chapter
 * @param version - Bible version (e.g., 'WEB', 'KJV')
 * @param book - Book name (e.g., 'John', 'Genesis')
 * @param chapter - Chapter number
 */
export async function getBibleChapter(
    version: string,
    book: string,
    chapter: number
): Promise<BibleChapter | null> {
    const cacheKey = `${version}-${book}-${chapter}`;

    if (cache.has(cacheKey)) {
        const cached = cache.get(cacheKey);
        if (Date.now() - cached.timestamp < CACHE_DURATION) {
            return cached.data;
        }
    }

    try {
        // Format: /WEB/John/3.json
        const response = await fetch(
            `${BIBLE_API_BASE}/${version}/${encodeURIComponent(book)}/${chapter}.json`
        );

        if (!response.ok) {
            throw new Error(`Failed to fetch chapter: ${response.statusText}`);
        }

        const data = await response.json();

        const chapterData: BibleChapter = {
            reference: `${book} ${chapter}`,
            verses: data.verses || [],
            version,
        };

        cache.set(cacheKey, {
            data: chapterData,
            timestamp: Date.now(),
        });

        return chapterData;
    } catch (error) {
        console.error(`Error fetching ${book} ${chapter}:`, error);
        return null;
    }
}

/**
 * Get specific verses
 * @param version - Bible version
 * @param book - Book name
 * @param chapter - Chapter number
 * @param verses - Verse numbers (e.g., [16] or [16, 17, 18])
 */
export async function getBibleVerses(
    version: string,
    book: string,
    chapter: number,
    verses: number[]
): Promise<BibleVerse[]> {
    const chapterData = await getBibleChapter(version, book, chapter);

    if (!chapterData) {
        return [];
    }

    return chapterData.verses.filter(v => verses.includes(v.verse));
}

/**
 * Get a single verse
 */
export async function getBibleVerse(
    version: string,
    book: string,
    chapter: number,
    verse: number
): Promise<BibleVerse | null> {
    const verses = await getBibleVerses(version, book, chapter, [verse]);
    return verses[0] || null;
}

/**
 * Parse verse reference (e.g., "John 3:16" or "Genesis 1:1-3")
 */
export function parseVerseReference(reference: string): {
    book: string;
    chapter: number;
    verses: number[];
} | null {
    // Match patterns like "John 3:16" or "Genesis 1:1-3"
    const match = reference.match(/^([A-Za-z\s]+)\s+(\d+):(\d+)(?:-(\d+))?$/);

    if (!match) {
        return null;
    }

    const book = match[1].trim();
    const chapter = parseInt(match[2]);
    const startVerse = parseInt(match[3]);
    const endVerse = match[4] ? parseInt(match[4]) : startVerse;

    const verses = [];
    for (let i = startVerse; i <= endVerse; i++) {
        verses.push(i);
    }

    return { book, chapter, verses };
}

/**
 * Get verses by reference string
 */
export async function getVersesByReference(
    reference: string,
    version: string = 'WEB'
): Promise<BibleVerse[]> {
    const parsed = parseVerseReference(reference);

    if (!parsed) {
        console.error(`Invalid verse reference: ${reference}`);
        return [];
    }

    return getBibleVerses(version, parsed.book, parsed.chapter, parsed.verses);
}

/**
 * Search the Bible
 * Note: This is a simplified search. For production, you might want to use
 * a more robust search API or implement full-text search in your database.
 */
export async function searchBible(
    query: string,
    version: string = 'WEB',
    maxResults: number = 20
): Promise<BibleVerse[]> {
    // This is a placeholder - you might want to implement server-side search
    // or use a dedicated Bible search API
    console.warn('Bible search is not fully implemented yet');
    return [];
}

export default {
    getBibleVersions,
    getBibleChapter,
    getBibleVerses,
    getBibleVerse,
    parseVerseReference,
    getVersesByReference,
    searchBible,
};
