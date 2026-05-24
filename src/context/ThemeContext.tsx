import React, { useEffect, useState } from "react";
import type { Theme } from "../types/theme";
import { ThemeContext } from "../hooks/useTheme";


// 3. Create the Provider (The "Broadcast Station")
export const ThemeProvider: React.FC<{children: React.ReactNode}> = ({children}) => {
    // Check localStorage if the user already picked a theme before
    const [theme, setTheme] = useState<Theme>(
     (localStorage.getItem('app-theme') as Theme) || 'light'
    )

    // Every time 'theme' changes, update the <html> tag and save to storage
    useEffect(()=>{
        const root = window.document.documentElement;
        root.classList.remove('light','dark');
        root.classList.add(theme);
        localStorage.setItem('app-theme',theme);
    })

    const toggleTheme = () => {
        setTheme((prev) => (prev === 'light' ? 'dark' : 'light'));
    }

    return (
        <ThemeContext.Provider value={{theme, toggleTheme}}>
            {children}
        </ThemeContext.Provider>
    )
}

