import s from "./FilterMoviesGrid.module.css";
import {Card} from "@/common/components/Card/Card.tsx";
import {Pagination} from "@/common/components/Pagination/Pagination.tsx";
import {useParams, useSearchParams} from "react-router-dom";
import type {MoviesResponse} from "@/common/types/types.ts";
import {getTitleBySlug} from "@/common/utils/categoryHelpers.ts";


type Props = {
    data: MoviesResponse | undefined

};


export const FilterMoviesGrid = ({data}: Props) => {
    const {category} = useParams<{ category: string }>();
    const [searchParams, setSearchParams] = useSearchParams();


    const setCurrentPageHandler = (page: number) => {
        searchParams.set("page", page.toString())
        setSearchParams(searchParams)
    }


    const title = getTitleBySlug(category)



    return (
        <>
            {category && <h2 className={s.title}>{title}</h2>}
            <div className={s.grid}>
                {data?.results.map(mov => {
                    return (
                        <Card key={mov.id} movie={mov}/>
                    )
                })}
            </div>
            {data?.total_pages && data?.total_pages > 1 &&
                <Pagination pagesCount={500} currentPage={data?.page ?? 0}
                            setCurrentPage={setCurrentPageHandler}/>}
        </>
    );
};