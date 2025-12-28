import { useContext } from "react";
import { LanguageContext } from "./i18n/LanguageContext";
import Upload from "./components/Upload";
import LanguageSwitcher from "./components/LanguageSwitcher";

export default function App() {
    const { text } = useContext(LanguageContext);

    return (
        <div style={{ maxWidth: "1000px", margin: "auto", padding: "24px" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <h1>{text.title}</h1>
                <LanguageSwitcher />
            </div>

            <Upload />
        </div>
    );
}
