import {NavLink} from "react-router";
import {useState} from "react";
import type {Movie} from "@/common/types/types.ts";
import s from './Card.module.css'
import {useDispatch} from "react-redux";
import {addFavoritesAC, deleteFavoritesAC} from "@/app/model/app-slice.ts";
import {Path} from '@/common/routing'
import {getColorAverage} from "@/common/utils/getColorAverage.ts";



type Props = {
    movie: Movie
};

export const Card = ({movie}: Props) => {
    const [liked, setLiked] = useState(movie.adult);
    const dispatch = useDispatch();

    const toggleLike = () => {
        setLiked((prev) => !prev);

        const myCard = {
            adult: true,
            id: movie.id,
            title: movie.title,
            poster_path: movie.poster_path,
            vote_average: movie.vote_average
        }

        if (!liked) {
            dispatch(addFavoritesAC({card: myCard}))
        } else {
            dispatch(deleteFavoritesAC({id: movie.id}))
        }


    }

    const average = movie.vote_average.toFixed(1)
    const backroundColorSpan = getColorAverage(Number(average))

    return (
        <article className={s.article}>
            <div className={s.posterFrame}>
                <NavLink className={s.posterLink} to={Path.MOVIE_DETAILS.replace(':id', String(movie.id))}>
                    <img className={s.posterImage}
                         src={movie.poster_path ?
                             `https://image.tmdb.org/t/p/w185/${movie.poster_path}` :
                             'https://placehold.co/250x350?text=No Poster'}
                         alt="poster"/>
                    <span style={{backgroundColor: backroundColorSpan}}
                                          className={s.ratingBadge}>{average}</span>
                </NavLink>
                <button onClick={toggleLike} className={`${s.buttonLike} ${liked ? s.liked : ""}`}>
                    <span>{liked ? '💛' : '🤍'}</span>
                </button>
            </div>
            <NavLink to={Path.MOVIE_DETAILS.replace(':id', String(movie.id))}>
                <h3 className={s.title}>{movie.title}</h3>
            </NavLink>
        </article>
    );
};