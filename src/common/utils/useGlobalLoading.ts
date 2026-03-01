import { useSelector } from 'react-redux'
import type {RootState} from "@/app/store.ts";

export const useGlobalLoading = () => {
    return useSelector((state: RootState) => {
        // Получаем все активные запросы из RTK Query API
        const queries = Object.values(state.api.queries || {})

        const hasActiveQueries = queries.some(query => query?.status === 'pending')


        return hasActiveQueries
    })
}