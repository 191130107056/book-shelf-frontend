import type React from "react";
import { useTheme } from "../../hooks/useTheme";
import { BarChart3, LayoutDashboard, Library, Moon, Sun } from "lucide-react";
import { APP_STRINGS } from "../../constants/strings";
import NavLink from "./NavLink ";

export const Navbar: React.FC = () => {
  const { theme, toggleTheme } = useTheme();

  return (
    <nav className="sticky top-0 z-50 w-full border-b border-gray-200 dark:border-gray-800 bg-card-bg/80 backdrop-blur-md">
      <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
        {/* Logo Section */}
        <div className="flex items-center gap-2">
          <div className="bg-brand-primary p-1.5 rounded-lg">
            <Library className="text-white" size={20} />
          </div>
          <span className="text-xl font-black tracking-tighter text-brand-primary">
            {APP_STRINGS.NAV.HOME.toUpperCase()}
          </span>
        </div>

        {/* Links (Hidden on mobile for now) */}
        <div className="hidden md:flex items-center gap-8 text-sm font-bold text-gray-500 dark:text-gray-400">
            <NavLink icon={<LayoutDashboard size={18}/>} label={APP_STRINGS.NAV.HOME} active/>
            <NavLink icon={<Library size={18}/>} label={APP_STRINGS.NAV.COLLECTION}/>
            <NavLink icon={<BarChart3 size={18}/>} label={APP_STRINGS.NAV.STATS} />
        </div>

         {/* Theme Toggle Button */}
        <button
        onClick={toggleTheme}
        className="p-2 rounded-xl bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-300 hover:ring-2 ring-brand-primary transition-all cursor-pointer "
        >
        {theme === 'light' ? <Moon size={20}/> : <Sun size={20}/>}
    </button>
      </div>
    </nav>
  );
};
