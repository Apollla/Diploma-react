import { Link } from "react-router-dom";
import { useRef, type FunctionComponent } from "react";
import { useOnClickOutside } from "../../../../hooks/useOutsideClick";
import { Sun, Moon } from "lucide-react";
import LogoDark from "../../../../assets/svg/logo.svg";
import LogoLight from "../../../../assets/svg/logo-white.svg";

type LinkItem = {
  label: string;
  href: string;
};

type Props = {
  onToggleMenu: () => void;
  links: LinkItem[];
  theme: string;
  onToggleTheme: () => void;
};

export const BurgerMenuView: FunctionComponent<Props> = ({
  onToggleMenu,
  links,
  theme,
  onToggleTheme,
}) => {
  const menuRef = useRef<HTMLDivElement>(null);
  useOnClickOutside(menuRef, onToggleMenu);

  return (
    <div className="fixed z-50 inset-0 bg-black/70 md:hidden">
      <div
        ref={menuRef}
        className="absolute dark:bg-gray-800 flex flex-col justify-between items-center top-0 right-0 bottom-0 w-[300px] bg-white animate-slide-in p-6"
      >
        <div className="w-full flex justify-between items-start">
          <img
            src={theme === "light" ? LogoDark : LogoLight}
            alt="Logo"
            className="h-6 w-auto"
          />
          <button className="flex flex-col cursor-pointer" onClick={onToggleMenu}>
            <span className="w-8 h-1 rounded-full bg-black dark:bg-white rotate-45 relative top-1"></span>
            <span className="w-8 h-1 rounded-full bg-black dark:bg-white -rotate-45"></span>
          </button>
        </div>

        <nav className="flex flex-col text-xl capitalize gap-4 justify-center items-center flex-1 mt-8">
          {links.map((link) =>
            link.label === "Donate" ? (
              <Link
                key={link.href}
                to={link.href}
                className={`px-4 py-2 rounded-md transition ${
                  theme === "light"
                    ? "bg-black text-white hover:bg-gray-800"
                    : "bg-white text-black hover:bg-gray-200"
                }`}
                onClick={onToggleMenu}
              >
                {link.label}
              </Link>
            ) : (
              <Link
                key={link.href}
                to={link.href}
                className={`transition ${
                  theme === "light"
                    ? "text-gray-800 hover:text-gray-600"
                    : "text-white hover:text-gray-300"
                }`}
                onClick={onToggleMenu}
              >
                {link.label}
              </Link>
            )
          )}
        </nav>

        <button
          className="cursor-pointer border border-gray-500 px-3 py-1 rounded-2xl flex items-center justify-center gap-2 dark:text-white"
          onClick={onToggleTheme}
        >
          {theme === "light" ? (
            <Sun size={18} className="text-yellow-500" />
          ) : (
            <Moon size={18} className="text-gray-200" />
          )}
        </button>
      </div>
    </div>
  );
};




