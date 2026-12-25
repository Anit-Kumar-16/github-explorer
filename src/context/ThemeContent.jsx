import { createContext, useEffect, useState } from "react";

export const ThemeContext = createContext();

export function ThemeProvider({children}){
    const [theme, setTheme] = useState(() => {
        return localStorage.getItem("github-theme") || "dark";
    });

    useEffect(() => {
        localStorage.setItem("github-theme", theme);
        document.documentElement.classList.toggle("dark", theme ==="dark");
    }, [theme]);

    function toggleTheme(){
        setTheme((prev) => (prev === "dark" ? "light" : "dark"));
    }


    return(
        <ThemeContext.Provider value={{theme, toggleTheme}}>{children}</ThemeContext.Provider>
    )
}