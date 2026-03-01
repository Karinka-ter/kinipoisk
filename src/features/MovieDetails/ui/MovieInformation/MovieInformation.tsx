import s from './MovieInformation.module.css'
import {useParams} from "react-router-dom";
import {
    useFetchCastsQuery,
    useFetchDetailsQuery,
    useFetchSimilarQuery
} from "@/features/MovieDetails/api/movieDetailsApi.ts";
import {SectionContent} from "@/features/MovieDetails/ui/MovieInformation/SectionContent/SectionContent.tsx";
import {Section} from "@/features/MovieDetails/ui/MovieInformation/Section/Section.tsx";


export const MovieInformation = () => {
    const {id} = useParams<{ id: string }>();

    const {data:dataContent, isLoading} = useFetchDetailsQuery(id ?? '')
    const {data: castContent} = useFetchCastsQuery(id ?? '')
    const {data: movieContent} = useFetchSimilarQuery(id ?? '')


    if (isLoading) return <div>sceleton</div>
    if (!dataContent) return <div>error</div>

    const firstSixCast = castContent? castContent.cast.slice(0, 6) : []
    const firstSixMovies = movieContent? movieContent.results.slice(0, 6) : []


    return (
        <section className={s.section}>
            <SectionContent data={dataContent}/>
            <Section cast={firstSixCast}/>
            <Section movie={firstSixMovies}/>
        </section>
    );
};