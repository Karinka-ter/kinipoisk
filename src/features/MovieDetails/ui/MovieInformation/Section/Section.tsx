import s from './Section.module.css'

import type {Movie} from "@/common/types/types.ts";

import {Card} from "@/common/components";
import type {Cast} from "@/features/MovieDetails/api/types.ts";
import {CardActor} from "@/features/MovieDetails/ui/MovieInformation/Section/CardActor/CardActor.tsx";

type Props = {
   cast?: Cast[]
    movie?: Movie[]
};

export const Section = ({cast,movie}: Props) => {

    return (
        <section className={s.section}>
           <div className={s.header}>
               <h2 className={s.title}>Similar Movies</h2>
           </div>
            <div className={s.grid}>
                {cast?.map(actor => (
                    <CardActor
                        key={actor.id}
                        profile_path={actor.profile_path}
                        name={actor.name}
                        character={actor.character}
                    />
                ))}

                {movie?.map(movieItem => (
                    <Card
                        key={movieItem.id}
                        movie={movieItem}
                    />
                ))}
            </div>
        </section>
    );
};