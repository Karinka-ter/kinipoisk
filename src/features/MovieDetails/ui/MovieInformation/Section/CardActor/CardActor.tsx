import s from './CardActor.module.css'

type Props = {
    name: string,
    character:string,
    profile_path?: string,
};

export const CardActor = ({name,character,profile_path}: Props) => {
    return (
        <div className={s.card}>
            <div className={s.avatarFrame}>
                <img className={s.avatar} src={profile_path ?
                    `https://image.tmdb.org/t/p/w185/${profile_path}` :
                    'https://placehold.co/250x350?text=No Poster'} alt="photo"/>
            </div>
            <div className={s.info}>
                <p className={s.name}>{name}</p>
                <p className={s.character}>{character}</p>
            </div>
        </div>
    );
};