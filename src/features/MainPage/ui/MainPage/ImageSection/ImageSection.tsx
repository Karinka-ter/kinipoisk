import s from "./ImageSection.module.css";
import {SearchForm} from "@/common/components/SearchForm/SearchForm.tsx";

type Props = {
    src: string | null;
};

export const ImageSection = ({src}: Props) => {

    return (
        <section className={s.sectionImage} style={{
            backgroundImage: src
                ? `url(https://image.tmdb.org/t/p/original${src})`
                : "none",

        }}>
            <div className={s.content}>
                <h1 className={s.title}>WELCOME</h1>
                <h2 className={s.subtitle}>Browse highlighted titles from TMDB</h2>
               <SearchForm isMainPage={true}/>
            </div>
        </section>
    );
};