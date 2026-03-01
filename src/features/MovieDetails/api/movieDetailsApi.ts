import {baseApi} from "@/app/baseApi.ts";
import type {MoviesResponse} from "@/common/types/types.ts";
import type{CastApi, MovieDetails} from "./types";

export const movieDetailsApi = baseApi.injectEndpoints({
    endpoints: (build) => ({
        fetchDetails: build.query<MovieDetails, string>({
            query: (id) => ({
                url: `movie/${id}`,
                method: "GET",
            }),
        }),
        fetchCasts: build.query<CastApi, string>({
            query: (id) => ({
                url: `movie/${id}/credits`,
                method: "GET",
            }),
        }),
        fetchSimilar: build.query<MoviesResponse, string>({
            query: (id) => ({
                url: `movie/${id}/similar`,
                method: "GET",
            }),
        }),


    }),
})

export const {useFetchDetailsQuery,useFetchCastsQuery,useFetchSimilarQuery} = movieDetailsApi