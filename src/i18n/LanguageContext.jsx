import { createContext, useState, useEffect } from "react";
import en from "./en.json";
import hi from "./hi.json";
import te from "./te.json";

export const LanguageContext = createContext();

const languages = { en, hi, te };

export function LanguageProvider({ children }) {
    const [lang, setLang] = useState("en");
    const [text, setText] = useState(en);

    useEffect(() => {
        setText(languages[lang]);
    }, [lang]);

    return (
        <LanguageContext.Provider value={{ lang, setLang, text }}>
            {children}
        </LanguageContext.Provider>
    );
}
