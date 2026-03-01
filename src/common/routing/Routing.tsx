import {Navigate, Route, Routes} from "react-router-dom";
import {MainPage} from "@/features/MainPage/ui/MainPage/MainPage.tsx";
import {CategoryMovies} from "@/features/CategoryMovies/CategoryMovies.tsx";
import {FilteredMovies} from "@/features/Filtered/ui/FilteredMovies/FilteredMovies.tsx";
import {Search} from "@/features/Search/Search.tsx";
import {Favorites} from "@/features/Favorites/Favorites.tsx";
import {MovieInformation} from "@/features/MovieDetails/ui/MovieInformation/MovieInformation.tsx";




export const Path ={
    MAIN_PAGE: '/',
    CATEGORY_MOVIES: 'categoryMovies',
    FILTERED_MOVIES: 'filteredMovies',
    SEARCH: 'Search',
    FAVORITES: 'Favorites',
    POPULAR: '/categoryMovies/popular',
    TOP_RATED : '/categoryMovies/top_rated',
    UPCOMING:'/categoryMovies/upcoming',
    NOW_PLAYING:'/categoryMovies/now_playing',
    MOVIE_DETAILS:'/movie_details/:id',
} as const;

export const Routing = () => {
    return (
        <Routes>
                <Route path={Path.CATEGORY_MOVIES} element={<Navigate to={Path.POPULAR} replace />} />
                <Route path="/categoryMovies/:category" element={<CategoryMovies />} />
                <Route path={Path.MAIN_PAGE} element={<MainPage/>} />
                <Route path={Path.FILTERED_MOVIES} element={<FilteredMovies/>} />
                <Route path={Path.SEARCH} element={<Search/>} />
                <Route path={Path.FAVORITES} element={<Favorites/>} />
                <Route path={Path.MOVIE_DETAILS} element={<MovieInformation/>}/>
            </Routes>
    );
};