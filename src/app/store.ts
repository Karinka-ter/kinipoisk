import {combineReducers, configureStore} from '@reduxjs/toolkit'
import {appReducer} from "./model/app-slice.ts";
import {baseApi} from "@/app/baseApi.ts";


// объединение reducer'ов с помощью combineReducers
const rootReducer = combineReducers({
    app: appReducer,
    [baseApi.reducerPath]: baseApi.reducer,
})

// создание store
export const store = configureStore({
    reducer: rootReducer,
    middleware: getDefaultMiddleware => getDefaultMiddleware().concat(baseApi.middleware),
})

// автоматическое определение типа всего объекта состояния
export type RootState = ReturnType<typeof store.getState>
// автоматическое определение типа метода dispatch
export type AppDispatch = typeof store.dispatch

