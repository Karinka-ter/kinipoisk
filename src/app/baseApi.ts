import {createApi, fetchBaseQuery} from '@reduxjs/toolkit/query/react'
import {handleErrors} from "@/common/utils/handleErrors.ts";

export const baseApi = createApi({
    reducerPath: 'api',
    tagTypes: [],
    baseQuery: async (args, api, extraOptions) => {

        const rawBaseQuery = fetchBaseQuery({
            baseUrl: import.meta.env.VITE_BASE_URL,
            headers: {
                accept: 'application/json',
                Authorization: `Bearer ${import.meta.env.VITE_API_KEY}`,
            },
        })

        const result = await rawBaseQuery(args, api, extraOptions)
        if (result.error) {
            handleErrors(result.error)
        }

        return result
    },

    endpoints: () => ({}),
})



