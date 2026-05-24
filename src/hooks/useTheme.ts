// 4. Create a custom "Hook" to make it easy to use in other files

import { createContext, useContext } from "react";
import type { ThemeContextType } from "../types/theme";

// 2. Create the Context (The "Messenger")
export const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

export const useTheme = () =>{
    const context = useContext(ThemeContext);
    if(!context) throw new Error('useTheme must be used within a ThemeProvider')
        return context
}