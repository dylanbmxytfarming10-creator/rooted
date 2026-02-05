export interface Database {
    public: {
        Tables: {
            profiles: {
                Row: {
                    id: string;
                    email: string;
                    full_name: string | null;
                    created_at: string;
                    current_reading_path: string | null;
                    preferences: {
                        theme?: 'light' | 'dark';
                        music_preference?: string;
                        notifications?: boolean;
                    } | null;
                };
                Insert: {
                    id: string;
                    email: string;
                    full_name?: string | null;
                    current_reading_path?: string | null;
                    preferences?: any | null;
                };
                Update: {
                    id?: string;
                    email?: string;
                    full_name?: string | null;
                    current_reading_path?: string | null;
                    preferences?: any | null;
                };
            };
            reading_progress: {
                Row: {
                    id: string;
                    user_id: string;
                    path_name: string;
                    current_book: string;
                    current_chapter: number;
                    completed_at: string | null;
                    last_accessed: string;
                };
                Insert: {
                    id?: string;
                    user_id: string;
                    path_name: string;
                    current_book: string;
                    current_chapter: number;
                    completed_at?: string | null;
                    last_accessed?: string;
                };
                Update: {
                    path_name?: string;
                    current_book?: string;
                    current_chapter?: number;
                    completed_at?: string | null;
                    last_accessed?: string;
                };
            };
            user_notes: {
                Row: {
                    id: string;
                    user_id: string;
                    verse_reference: string;
                    note_text: string;
                    highlight_color: string | null;
                    created_at: string;
                };
                Insert: {
                    id?: string;
                    user_id: string;
                    verse_reference: string;
                    note_text: string;
                    highlight_color?: string | null;
                    created_at?: string;
                };
                Update: {
                    note_text?: string;
                    highlight_color?: string | null;
                };
            };
            user_prayers: {
                Row: {
                    id: string;
                    user_id: string;
                    prayer_category: string;
                    prayer_text: string;
                    is_template: boolean;
                    created_at: string;
                };
                Insert: {
                    id?: string;
                    user_id: string;
                    prayer_category: string;
                    prayer_text: string;
                    is_template?: boolean;
                    created_at?: string;
                };
                Update: {
                    prayer_category?: string;
                    prayer_text?: string;
                };
            };
            course_progress: {
                Row: {
                    id: string;
                    user_id: string;
                    course_id: string;
                    lesson_id: string;
                    completed: boolean;
                    reflection_note: string | null;
                    completed_at: string | null;
                };
                Insert: {
                    id?: string;
                    user_id: string;
                    course_id: string;
                    lesson_id: string;
                    completed?: boolean;
                    reflection_note?: string | null;
                    completed_at?: string | null;
                };
                Update: {
                    completed?: boolean;
                    reflection_note?: string | null;
                    completed_at?: string | null;
                };
            };
            devotionals: {
                Row: {
                    id: string;
                    date: string;
                    title: string;
                    scripture_reference: string;
                    content: string;
                    reflection_question: string;
                    prayer_topic: string;
                };
                Insert: {
                    id?: string;
                    date: string;
                    title: string;
                    scripture_reference: string;
                    content: string;
                    reflection_question: string;
                    prayer_topic: string;
                };
                Update: {
                    date?: string;
                    title?: string;
                    scripture_reference?: string;
                    content?: string;
                    reflection_question?: string;
                    prayer_topic?: string;
                };
            };
        };
    };
}
