import s from "./InputsRange.module.css";
import type {QueryParams} from "@/features/Filtered/lib/types/types.ts";

type Props = {
    queryParams: QueryParams
    changeAverageHandler: (value: number, meaning: "gte" | "lte") => void;
}

export const InputsRange = ({queryParams, changeAverageHandler}: Props) => {

    const lte = queryParams["vote_average.lte"]
    const gte = queryParams["vote_average.gte"]


    return (
        <div className={s.container}>
            <div className={s.header}>
                <span>Rating</span>
                <span
                    className={s.values}>{`${gte} - ${lte}`}</span>
            </div>
            <div className={s.ranges}>
                <div className={s.rangeTrack}></div>
                <div className={s.rangeFill} style={{
                    left: `${(gte / 10) * 100}%`,
                    width: `${((lte - gte) / 10) * 100}%`
                }}></div>
                <input onChange={(event) => changeAverageHandler(Number(event.target.value), 'gte')}
                       min={0}
                       max={10}
                       className={s.rangeInput}
                       type="range" value={gte} step={0.1}/>
                <input onChange={(event) => changeAverageHandler(Number(event.target.value), 'lte')}
                       min={0} max={10}
                       className={s.rangeInput}
                       type="range"
                       value={lte} step={0.1}/>
            </div>
        </div>


    );
};