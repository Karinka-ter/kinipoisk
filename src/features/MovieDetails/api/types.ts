import type {Movie} from "@/common/types/types.ts";

export interface MovieDetails extends Movie {
    belongs_to_collection: null | {
        id: number;
        name: string;
        poster_path: string | null;
        backdrop_path: string | null;
    };
    budget: number;
    genres: {
        id: number;
        name: string;
    }[];
    homepage: string | null;
    imdb_id: string | null;
    production_companies: {
        id: number;
        logo_path: string | null;
        name: string;
        origin_country: string;
    }[];
    production_countries: {
        iso_3166_1: string;
        name: string;
    }[];
    revenue: number;
    runtime: number | null;
    spoken_languages: {
        english_name: string;
        iso_639_1: string;
        name: string;
    }[];
    status: string; // Например: "Rumored", "Planned", "In Production", "Post Production", "Released", "Canceled"
    tagline: string | null;
}

export type Cast = {
    adult: boolean,
        gender: number,
        id: number,
        known_for_department: string,
        name: string,
        original_name: string,
        popularity:null,
        profile_path: string,
        cast_id: number,
        character: string,
        credit_id: string,
        order: number,
}

export type CastApi =  {
    id: number
    cast:Cast[]
}