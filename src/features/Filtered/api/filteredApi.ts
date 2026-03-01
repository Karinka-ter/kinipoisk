import {baseApi} from "@/app/baseApi.ts";
import type {MoviesResponse} from "@/common/types/types.ts";

export const filteredApi = baseApi.injectEndpoints({
    endpoints: (build) => ({
        fetchFilteredMovies: build.query<MoviesResponse, any>({
            query: (params) => ({
                url: 'discover/movie' ,
                method: "GET",
                params
            }),
        }),

    }),
})

export const {useFetchFilteredMoviesQuery}= filteredApi
