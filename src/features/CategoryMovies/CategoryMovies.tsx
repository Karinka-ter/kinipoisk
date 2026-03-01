import s from './CategoryMovies.module.css'
import {NavLink} from "react-router";
import {useLazyFetchFilterMoviesQuery} from "@/features/MainPage/api/moviesApi.ts";
import {useParams, useSearchParams} from "react-router-dom";
import {useEffect} from "react";
import {Path} from '@/common/routing'
import {FilterMoviesGrid} from "@/common/components";

export const CategoryMovies = () => {
    const {category} = useParams<{ category: string }>();
    const [searchParams] = useSearchParams();
    const page = searchParams.get("page")
    const [trigger, {data}] = useLazyFetchFilterMoviesQuery()


    useEffect(() => {
        if (page) {
            trigger({path: category, page: page});
        } else {
            trigger({path: category})
        }
    }, [page, category]);


    const getNavLinkClass = ({isActive}: { isActive: boolean }): string => {
        return isActive
            ? `${s.button} ${s.activeButton}`
            : s.button;
    }


    return (
                <section className={s.content}>
                    <div className={s.categorySwitchContainer}>
                        <div className={s.categoryButtons}>
                            <NavLink to="/categoryMovies/popular" className={getNavLinkClass}>
                                Popular
                            </NavLink>
                            <NavLink to={Path.TOP_RATED} className={getNavLinkClass}>
                                Top Rated
                            </NavLink>
                            <NavLink to={Path.UPCOMING} className={getNavLinkClass}>
                                Upcoming
                            </NavLink>
                            <NavLink to={Path.NOW_PLAYING} className={getNavLinkClass}>
                                Now Playing
                            </NavLink>
                        </div>
                    </div>
                    <FilterMoviesGrid data={data}/>
                </section>

    );
};