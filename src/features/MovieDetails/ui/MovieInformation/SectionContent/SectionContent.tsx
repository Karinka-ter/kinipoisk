
import {getColorAverage} from "@/common/utils/getColorAverage.ts";
import s from './SectionContent.module.css'

import {useNavigate} from "react-router-dom";
import type {MovieDetails} from "@/features/MovieDetails/api/types.ts";
import {formatingYear} from "@/features/MovieDetails/utils/formatingYear.ts";
import {formatRuntime} from "@/features/MovieDetails/utils/formatRuntime.ts";



type Props = {
    data:MovieDetails
};

export const SectionContent = ({data}: Props) => {
    const navigate = useNavigate();
 const {
        release_date,
            runtime,
            vote_average,
            poster_path,
            title,
            overview,
            genres
    } = data

    const year = formatingYear(release_date ?? '');
    const runTime = formatRuntime(runtime ?? 0)
    const average = Number(vote_average.toFixed(1))
    const backroundColorSpan = getColorAverage(average)

    return (
        <div className={s.content}>
            <div className={s.wrapper}>
                <img className={s.image} src={poster_path ?
                    `https://image.tmdb.org/t/p/w185/${poster_path}` :
                    'https://placehold.co/250x350?text=No Poster'} alt=""/>
            </div>
            <div className={s.details}>
                <div className={s.header}>
                    <div className={s.top}>
                        <h1 className={s.title}>{title}</h1>
                        <button className={s.button} onClick={() => navigate(-1)}>
                             Back
                        </button>
                    </div>
                    <div className={s.meta}>
                        {year && <span className={s.metaItem}>Release year: {year}</span>}
                        {average!==0 &&<span style={{backgroundColor: backroundColorSpan}} className={s.badge}>{average}</span>}
                        {runTime && <span className={s.metaItem}>Runtime: {runTime}</span>}
                    </div>
                </div>
                <p className={s.text}>{overview}</p>
                {genres.length>0 && <div className={s.sectionDetails}>
                    <h2 className={s.subTitle}>Genres</h2>
                    <ul className={s.list}>
                        {genres.map((genre) => {
                            return (
                                <li className={s.item} key={genre.id}>{genre.name}</li>
                            )
                        })}
                    </ul>
                </div>}
            </div>
        </div>
    );
};