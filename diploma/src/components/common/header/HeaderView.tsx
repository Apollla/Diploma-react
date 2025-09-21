import { Link } from "react-router-dom";
import { useAppDispatch, useAppSelector } from "../../../hooks/storeHooks";
import { toggleTheme } from "../../../features/theme/themeSlice";
import { HEADER_NAVIGATION_LINKS } from "../../../constants/navigations";
import { BurgerMenuView } from "./components/BurgerMenuView";
import LogoDark from "../../../assets/svg/logo.svg";
import LogoLight from "../../../assets/svg/logo-white.svg";
import { Sun, Moon } from "lucide-react";

type Props = {
  isOpenMenu: boolean;
  onToggleMenu: () => void;
};

export const HeaderView = ({ isOpenMenu, onToggleMenu }: Props) => {
  const { theme } = useAppSelector((state) => state.theme);
  const dispatch = useAppDispatch();

  return (
    <header className="w-full bg-white dark:bg-gray-900">
      <div className="max-w-[1440px] w-full mx-auto px-6 py-3 flex justify-between items-center">
        <div className="flex items-center gap-8">
          <img src={theme === "light" ? LogoDark : LogoLight} alt="Logo" className="h-6 w-auto" />
          <button
            onClick={() => dispatch(toggleTheme())}
            className="cursor-pointer border border-gray-500 px-3 py-1 rounded-2xl flex items-center justify-center gap-2 dark:text-white"
          >
            {theme === "light" ? <Sun size={18} className="text-yellow-500" /> : <Moon size={18} className="text-gray-200" />}
          </button>
        </div>

        <div className="hidden md:flex items-center gap-6">
          {HEADER_NAVIGATION_LINKS.map((link) =>
            link.label === "Donate" ? (
              <Link
                key={link.href}
                to={link.href}
                className={`px-4 py-2 rounded-md transition ${
                  theme === "light"
                    ? "bg-black text-white hover:bg-gray-800"
                    : "bg-white text-black hover:bg-gray-200"
                }`}
              >
                {link.label}
              </Link>
            ) : (
              <Link
                key={link.href}
                to={link.href}
                className={`transition ${
                  theme === "light"
                    ? "text-gray-800 hover:text-green-500"
                    : "text-white hover:text-gray-300"
                }`}
              >
                {link.label}
              </Link>
            )
          )}
        </div>

        <button
          className="flex flex-col gap-1 cursor-pointer md:hidden"
          onClick={onToggleMenu}
        >
          <span className="w-8 h-1 bg-black dark:bg-white"></span>
          <span className="w-8 h-1 bg-black dark:bg-white"></span>
          <span className="w-8 h-1 bg-black dark:bg-white"></span>
        </button>
      </div>

      {isOpenMenu && (
        <BurgerMenuView
          onToggleMenu={onToggleMenu}
          links={HEADER_NAVIGATION_LINKS}
          theme={theme}
          onToggleTheme={() => dispatch(toggleTheme())}
        />
      )}
    </header>
  );
};
