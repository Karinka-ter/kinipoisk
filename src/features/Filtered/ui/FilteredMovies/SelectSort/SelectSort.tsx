import s from "./SelectSort.module.css";


type Props = {
    changeSortHandler:(value:string)=>void,
};

export const SelectSort = ({changeSortHandler}: Props) => {

    const sort = [
        {search: 'popularity.desc', name: 'Popularity ↓'},
        {search: 'popularity.asc', name: 'Popularity ↑'},
        {search: 'vote_average.desc', name: 'Rating ↓'},
        {search: 'vote_average.asc', name: 'Rating ↑'},
        {search: 'primary_release_date.desc', name: 'Release Date ↓'},
        {search: 'primary_release_date.asc', name: 'Release Date ↑'},
        {search: 'original_title.asc', name: 'Title A-Z'},
        {search: 'original_title.desc', name: 'Title Z-A'},

    ]


    return (
        <div className={s.sortControls}>
            <label className={s.sortLabel}>
                Sort by
                <select onChange={(event)=>changeSortHandler(event.currentTarget.value)} className={s.sortSelect}>
                    {sort.map((item, i) => {
                        return (
                            <option key={i} value={item.search}>{item.name}</option>
                        )
                    })}
                </select>
            </label>
        </div>
    );
};