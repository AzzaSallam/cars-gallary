import { useTranslation } from "react-i18next";
import logo from '../../public/assets/logo.png'
import { Link, NavLink } from "react-router-dom";

const NavBar = () => {

    const {t} = useTranslation();

  return (
    <div className='bg-gray-100 p-container flex flex-row items-center justify-between'>

        {/* LOGO */}
        <div>
           <Link> <img src={logo} className='w-[80px]'/> </Link> 
        </div>

        {/* NAV LINKS */}
        <ul className=" flex flex-row">
            <li><NavLink>{t("navbar.home")}</NavLink></li>
            <li><NavLink>{t("navbar.about")}</NavLink></li>
            <li><NavLink>{t("navbar.gallery")}</NavLink></li>
            <li><NavLink>{t("navbar.contact")}</NavLink></li>
        </ul>
    </div>
  )
}

export default NavBar ;
