import {createSlice} from "@reduxjs/toolkit";
import type {myCardType, ThemeModeType} from "@/common/types/types.ts";

export const appSlice = createSlice({
    name: "app",
    initialState: {
        themeMode: localStorage.getItem("themeMode") as ThemeModeType,
        favorites: JSON.parse(localStorage.getItem('likeMovies') ?? '[]') as myCardType[],

    },
    selectors:{
        ThemeModeSelector:(state) => state.themeMode,
        FavoritesSelector: (state) =>state.favorites
    },
    reducers:  create => ({
        changeThemeModeAC: create.reducer<{ themeMode: ThemeModeType }>((state, action) => {
            state.themeMode = action.payload.themeMode
        }),
        deleteFavoritesAC:create.reducer<{id:number}>((state, action) => {
          const index = state.favorites.findIndex((favorite) => favorite.id === action.payload.id)
            state.favorites.splice(index, 1)
            localStorage.setItem('likeMovies', JSON.stringify([...state.favorites]))
        }),
        addFavoritesAC:create.reducer<{card:myCardType}>((state, action) => {
            const myMovie = state.favorites.find((favorite) => favorite.id === action.payload.card.id)
            if(!myMovie) {
                state.favorites.push(action.payload.card)
                localStorage.setItem('likeMovies', JSON.stringify([...state.favorites]))
            }

        })
    })
})

export const appReducer = appSlice.reducer;
export const {ThemeModeSelector,FavoritesSelector} = appSlice.selectors;
export const {changeThemeModeAC,deleteFavoritesAC,addFavoritesAC} = appSlice.actions;