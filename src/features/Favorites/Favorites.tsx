import s from './Favorites.module.css'
import {Card} from "@/common/components/Card/Card.tsx";
import type {myCardType} from "@/common/types/types.ts";
import {FavoritesSelector} from "@/app/model/app-slice.ts";
import {useSelector} from "react-redux";

export const Favorites = () => {

    const moviesFavotite = useSelector(FavoritesSelector)

    return (
        <>
            <section className={s.sectionTitle}>
                <h1 className={s.title}>Favorites</h1>
            </section>
            <section className={s.sectionContent}>
                <div className={s.sectionSubTitle}>
                    <h2 className={s.subTitle}>Favorite Movies</h2>
                </div>
                <div className={s.grid}>
                    {
                        moviesFavotite.map((movie: myCardType) => (
                            <Card key={movie.id} movie={movie}/>
                        ))
                    }
                </div>
            </section>
        </>

    );
};