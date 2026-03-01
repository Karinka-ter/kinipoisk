import s from './Search.module.css'
import {SearchForm} from "@/common/components/SearchForm/SearchForm.tsx";
import {useLazyFetchMoviesQuery} from "@/features/MainPage/api/moviesApi.ts";
import {useSearchParams} from "react-router";
import {FilterMoviesGrid} from "@/common/components/FilterMoviesGrid/FilterMoviesGrid.tsx";
import {useEffect} from "react";

export const Search = () => {
    const [searchParams] = useSearchParams();
    const query = searchParams.get("query");
    const page = searchParams.get("page")

    const [trigger, {data}] = useLazyFetchMoviesQuery()


    useEffect(() => {
        if (page && query) {
            trigger({query: query, page: page});
        } else if (query) {
            trigger({query: query});
        }

    }, [page, query, trigger]);


    return (
                <section className={s.page}>
                    <h1 className={s.title}>Search Results</h1>
                    <SearchForm query={query ?? ''} isMainPage={false}/>

                    <section className={s.section}>
                        <div className={s.header}>
                            {query && <h2 className={s.subTitle}>Results for "{query}"</h2>}
                        </div>
                        {!query && <p className={s.emptyMessage}>Enter a movie title to start searching.</p>}
                        {data?.results.length === 0 &&
                            <p className={s.emptyMessage}>No matches found for "{query}".</p>}
                        <FilterMoviesGrid data={data}/>
                    </section>
                </section>
    );
};