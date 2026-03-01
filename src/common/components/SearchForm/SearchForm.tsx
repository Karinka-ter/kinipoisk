import s from "./SearchForm.module.css";
import {useForm} from "react-hook-form";
import {useNavigate} from "react-router-dom";
import {Path} from '@/common/routing'

type Props = {
    isMainPage: boolean;
    query?: string;
}

export const SearchForm = ({isMainPage,query}: Props) => {
    const navigate = useNavigate();

    const {
        register,
        handleSubmit,
        formState: {isDirty}
    } = useForm({
        defaultValues: {
            search: query ?? ""
        }
    })


    const onSubmit = (data: { search: string }) => {
        if (isMainPage) {
            navigate(Path.SEARCH);
        }
        if (data.search) {
            navigate(`/search?query=${data.search}`);
        }

    };

    return (
        <form className={s.form} onSubmit={handleSubmit(onSubmit)}>
            <input className={s.formInput}
                   type="search"
                   placeholder={"Search for a movie"}  {...register("search")} />
            <input disabled={!isDirty} className={s.button} defaultValue="Search" type="submit"/>
        </form>
    );
};