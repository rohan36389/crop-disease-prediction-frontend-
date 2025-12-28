import { useContext } from "react";
import { LanguageContext } from "../i18n/LanguageContext";

export default function LanguageSwitcher() {
    const { lang, setLang } = useContext(LanguageContext);

    return (
        <select value={lang} onChange={e => setLang(e.target.value)}>
            <option value="en">English</option>
            <option value="hi">हिंदी</option>
            <option value="te">తెలుగు</option>
        </select>
    );
}
