// 1. Define what data we are sharing
export type Theme = 'light' | 'dark';

export interface ThemeContextType {
    theme: Theme;
    toggleTheme: ()=>void;
}