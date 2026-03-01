import s from "./MainPage.module.css"
import {useEffect, useState} from "react"
import {randomMoviesNumber} from "@/common/utils/randomMovies"
import {ImageSection} from "@/features/MainPage/ui/MainPage/ImageSection/ImageSection.tsx";
import {SectionMovies} from "@/features/MainPage/ui/MainPage/SectionMovies/SectionMovies.tsx";
import {useFetchFilterMoviesQuery} from "@/features/MainPage/api/moviesApi.ts";


export const MainPage = () => {
    const [randomIndex, setRandomIndex] = useState<number>(0)
    const {data: popularMovies} = useFetchFilterMoviesQuery({path: 'popular'})
    const {data: topRatesMovies} = useFetchFilterMoviesQuery({path: 'top_rated'})
    const {data: topUpcomingMovies} = useFetchFilterMoviesQuery({path: 'upcoming'})
    const {data: nowPlayingMovies} = useFetchFilterMoviesQuery({path: 'now_playing'})


    useEffect(() => {
        if (!popularMovies?.results.length) return
        // eslint-disable-next-line react-hooks/set-state-in-effect
        setRandomIndex(randomMoviesNumber(popularMovies.results.length))
    }, [popularMovies])

    const imageUrl = popularMovies?.results[randomIndex]?.backdrop_path


    return (
        <section className={s.section}>
            <ImageSection src={imageUrl ?? null}/>
            <div>
                <SectionMovies title={'Popular movies'} movies={popularMovies?.results ?? []}/>
                <SectionMovies title={'Top Rates'} movies={topRatesMovies?.results ?? []}/>
                <SectionMovies title={'Upcoming Movies'} movies={topUpcomingMovies?.results ?? []}/>
                <SectionMovies title={'Now Playing Movies'} movies={nowPlayingMovies?.results ?? []}/>
            </div>
        </section>

    )
}

