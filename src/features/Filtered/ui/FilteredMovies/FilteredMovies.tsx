import s from './FilteredMovies.module.css'
import {Card, Pagination} from "@/common/components";
import {useFetchFilteredMoviesQuery} from "@/features/Filtered/api/filteredApi.ts";
import {InputsRange} from "@/features/Filtered/ui/FilteredMovies/InputsRange/InputsRange.tsx";
import {GenreButtons} from "@/features/Filtered/ui/FilteredMovies/GenreButtons/GenreButtons.tsx";
import {SelectSort} from "@/features/Filtered/ui/FilteredMovies/SelectSort/SelectSort.tsx";
import {useState} from "react";
import type {QueryParams} from "@/features/Filtered/lib/types/types.ts";
import {useDebounce} from "@/features/Filtered/lib/utils/useDebounce.ts";

export const FilteredMovies = () => {
    const [queryParams, setQueryParams] = useState<QueryParams>({
        page: 1,
        "vote_average.gte": 0,
        "vote_average.lte": 10,
        with_genres: '',
        sort_by: '',
    })


    const debouncedQueryParams = useDebounce(queryParams, 200);
    const {data, isLoading} = useFetchFilteredMoviesQuery(debouncedQueryParams);


    const changePageHandler = (newPage: number) => {
        setQueryParams(prev => ({...prev, page: newPage}))
    }

    const changeSortHandler = (value: string) => {
        setQueryParams(prev => ({...prev, sort_by: value}))
    }

    const resetHandler = () => {
        setQueryParams({
            page: 1,
            "vote_average.gte": 0,
            "vote_average.lte": 10,
            with_genres: '',
            sort_by: '',
        });
    }

    const changeAverageHandler = (value: number, meaning: "gte" | "lte") => {
        setQueryParams(prev => {
            if (meaning === "gte") {
                return {
                    ...prev,
                    "vote_average.gte": Math.min(value, prev["vote_average.lte"] - 0.1),
                };
            } else {
                return {
                    ...prev,
                    "vote_average.lte": Math.max(value, prev["vote_average.gte"] + 0.1),
                };
            }
        });
    };

    const changeGenre = (genreArr: string[]) => {
        setQueryParams(prev => ({
            ...prev,
            with_genres: genreArr.join(","),
        }));
    };

    if (isLoading) return <div>Skeleton</div>;
    if (!data) return <div>Loading...</div>;


    return (
        <section className={s.page}>
            <div className={s.content}>
                <div className={s.filtersColumn}>
                    <div className={s.filters}>
                        <h2 className={s.filtersTitle}>Filters / Sort</h2>
                        <SelectSort changeSortHandler={changeSortHandler}/>
                        <InputsRange queryParams={queryParams} changeAverageHandler={changeAverageHandler}/>
                        <GenreButtons queryParams={queryParams} changeGenre={changeGenre}/>
                        <div className={s.actions}>
                            <button onClick={resetHandler} className={s.resetButton}>Reset filters</button>
                        </div>
                    </div>
                </div>
                <div className={s.moviesColumn}>
                    <div className={s.sectionMovies}>
                        <div className={s.gridMovies}>
                            {data?.results.map((movie) => (
                                <Card movie={movie}/>
                            ))}
                        </div>
                        <div className={s.containerPaginator}>
                            {data?.total_pages > 1 && <Pagination currentPage={data.page}
                                                                  setCurrentPage={(page) => changePageHandler(page)}
                                                                  pagesCount={data.total_pages > 500 ? 500 : data.total_pages}/>}
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};