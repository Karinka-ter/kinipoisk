import s from './App.module.css'
import {ThemeModeSelector} from "./model/app-slice.ts";
import {useSelector} from "react-redux";
import {useEffect} from "react";
import {Main} from "@/app/Main.tsx";
import {Footer, Header} from "@/common/components";
import {LinearProgress} from "@/common/components/LinearProgress/LinearProgress.tsx";
import {useGlobalLoading} from "@/common/utils/useGlobalLoading.ts";

export function App() {
    const mode = useSelector(ThemeModeSelector);
    const isGlobalLoading = useGlobalLoading()

    useEffect(() => {
        document.documentElement.setAttribute("data-theme", mode);
    }, [mode]);


    return (
        <div className={s.body}>
            <Header/>
            {isGlobalLoading && <LinearProgress />}
            <Main/>
            <Footer/>
        </div>

    )
}


