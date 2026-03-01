export type ThemeModeType = 'light' | 'dark';


export interface Movie {
    adult: boolean;
    backdrop_path?: string | null;
    genre_ids?: number[];
    id: number;
    original_language?: string;
    original_title?: string;
    overview?: string;
    popularity?: number;
    poster_path: string | null;
    release_date?: string; // формат: "YYYY-MM-DD"
    title: string;
    video?: boolean;
    vote_average: number;
    vote_count?: number;
}

export interface MoviesResponse {
    page: number;
    results: Movie[];
    total_pages: number;
    total_results: number;
}

export type myCardType = {
    adult: boolean,
    id: number,
    title: string,
    poster_path: string | null;
    vote_average: number,
}