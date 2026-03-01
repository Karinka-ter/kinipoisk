import {NavLink} from "react-router";
import s from './SectionMovies.module.css'
import type {Movie} from "@/common/types/types.ts";
import {Card} from "@/common/components/Card/Card.tsx";
import {randomMoviesNumber} from "@/common/utils/randomMovies.ts";
import {getSlugByTitle} from "@/common/utils/categoryHelpers.ts";


type Props = {
    movies: Movie[]
    title: string
};
export const SectionMovies = ({movies, title}: Props) => {
    const startIndex = randomMoviesNumber(movies.length-6);
    const firstSix = movies.slice(startIndex, startIndex+6)


    const path = getSlugByTitle(title)

    return (
        <section className={s.sectionMovies}>
            <div className={s.sectionTitle}>
                <h2 className={s.title}>{title}</h2>
                <NavLink className={s.button} to={`/categoryMovies/${path}`}>View more</NavLink>
            </div>
            <div className={s.gridMoviesContainer}>
                {firstSix.map((el, i) => (
                      <Card movie={el} key={i} />
                    ))}
            </div>
        </section>
    );
};

