import s from './Header.module.css'
import {NavLink} from "react-router";
import {useDispatch, useSelector} from "react-redux";
import {changeThemeModeAC, ThemeModeSelector} from "@/app/model/app-slice.ts";
import logo from "@/assets/svg/logo.svg"
import {Path} from '@/common/routing'

export const Header = () => {

    const themeMode = useSelector(ThemeModeSelector);
    const dispatch = useDispatch();


    const changeThemeModeHandler = () => {
        const changeTheme = themeMode === "light" ? "dark" : "light";
        dispatch(changeThemeModeAC({themeMode: changeTheme}));
        localStorage.setItem("themeMode", changeTheme);
    }

    const getNavLinkClass = ({isActive}: { isActive: boolean }): string => {
        return isActive
            ? `${s.link} ${s.linkActive}`
            : s.link;
    }

    return (
        <header className={s.header}>
            <div className={s.headerContainer}>
                <a href={Path.MAIN_PAGE}><img className={s.logo} src={logo} alt="logo"/></a>
                <nav className={s.navBar}>
                    <NavLink className={getNavLinkClass} to={Path.MAIN_PAGE}>Main</NavLink>
                    <span className={s.separator}>|</span>
                    <NavLink className={getNavLinkClass} to={Path.CATEGORY_MOVIES}>Category Movies</NavLink>
                    <span className={s.separator}>|</span>
                    <NavLink className={getNavLinkClass} to={Path.FILTERED_MOVIES}>Filtered Movies</NavLink>
                    <span className={s.separator}>|</span>
                    <NavLink className={getNavLinkClass} to={Path.SEARCH}>Search</NavLink>
                    <span className={s.separator}>|</span>
                    <NavLink className={getNavLinkClass} to={Path.FAVORITES}>Favorites</NavLink>
                </nav>
                <button onClick={changeThemeModeHandler}
                        className={s.themeButton}>{themeMode === 'light' ? '🌙' : '☀️'}</button>
            </div>
        </header>
    );
};

