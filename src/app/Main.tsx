import s from './Main.module.css'
import {Routing} from "@/common/routing";
import {ToastContainer} from "react-toastify";


export const Main = () => {


    return (
        <div className={s.main}>
            <div className={s.box}>
                <div className={s.container}>
                    <ToastContainer />
                    <Routing/>
                </div>
            </div>
        </div>
    );
};