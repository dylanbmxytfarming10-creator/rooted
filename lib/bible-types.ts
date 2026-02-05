export interface BibleVerse {
    book: string;
    chapter: number;
    verse: number;
    text: string;
}

export interface BibleChapter {
    reference: string;
    verses: BibleVerse[];
    version: string;
}

export interface BibleVersion {
    id: string;
    name: string;
    abbreviation: string;
    language: string;
}
