import {baseApi} from "@/app/baseApi.ts";
import type {MoviesResponse} from "@/common/types/types.ts";

export type SearchParams = {
    page?: string,
    query?: string,
    path?: string,
}


export const moviesApi = baseApi.injectEndpoints({
    endpoints: (build) => ({
        fetchMovies: build.query<MoviesResponse, SearchParams>({
            query: ({ query, page }) => ({
                url: "search/movie",
                method: "GET",
                params: {
                    query,
                    page
                },
            }),
        }),
        fetchFilterMovies: build.query<MoviesResponse, SearchParams>({
            query: ({ query, page,path }) => ({
                url: `movie/${path}`,
                method: "GET",
                params: {
                    query,
                    page
                },
            }),
        }),
        }),
})

export const {
    useLazyFetchMoviesQuery,
    useLazyFetchFilterMoviesQuery,
    useFetchFilterMoviesQuery
} = moviesApi