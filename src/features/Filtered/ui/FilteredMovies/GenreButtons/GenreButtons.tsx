import s from "./GengeButtons.module.css";
import type {QueryParams} from "@/features/Filtered/lib/types/types.ts";

type Props = {
    queryParams:QueryParams
    changeGenre:(genreArr: string[])=>void;
};


export const GenreButtons = ({queryParams,changeGenre}: Props) => {


    const activeGenre = queryParams.with_genres;

    const genresActive: string[] = []
    if (activeGenre) {
        genresActive.push(...activeGenre.split(","))
    }


    const changeGenreHandler = (genre: string) => {
        const index = genresActive.findIndex(el => el === genre.toString())
        if (index !== -1) {
            genresActive.splice(index, 1)
        } else {
            genresActive.push(genre.toString())
        }
        changeGenre(genresActive)

    }

    const movieGenres = [
        {id: '28', name: "Action"},
        {id: '12', name: "Adventure"},
        {id: '16', name: "Animation"},
        {id: '35', name: "Comedy"},
        {id: '80', name: "Crime"},
        {id: '99', name: "Documentary"},
        {id: '18', name: "Drama"},
        {id: '10751', name: "Family"},
        {id: '14', name: "Fantasy"},
        {id: '36', name: "History"},
        {id: '27', name: "Horror"},
        {id: '10402', name: "Music"},
        {id: '9648', name: "Mystery"},
        {id: '10749', name: "Romance"},
        {id: '878', name: "Science Fiction"},
        {id: '10770', name: "TV Movie"},
        {id: '53', name: "Thriller"},
        {id: '10752', name: "War"},
        {id: '37', name: "Western"}
    ];

    return (
        <div className={s.genres}>
            {movieGenres.map((genre) => {
                const isActive = genresActive.includes(genre.id.toString());
                return (
                    <button
                        key={genre.id}
                        onClick={() => changeGenreHandler(genre.id)}
                        className={
                            isActive
                                ? `${s.genreButton} ${s.genreButtonActive}`
                                : s.genreButton
                        }
                    >
                        {genre.name}
                    </button>
                );
            })}
        </div>
    );
};