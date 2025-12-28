import { useContext, useState } from "react";
import { LanguageContext } from "../i18n/LanguageContext";
import { predictCrop } from "../api";

import Prediction from "./Prediction";
import Remedies from "./Remedies";
import MarketPrices from "./MarketPrices";
import Schemes from "./Schemes";

export default function Upload() {
    const { text } = useContext(LanguageContext);

    const [file, setFile] = useState(null);
    const [preview, setPreview] = useState(null);
    const [result, setResult] = useState(null);
    const [loading, setLoading] = useState(false);

    const handleFile = (f) => {
        setFile(f);
        setPreview(URL.createObjectURL(f));
    };

    const handlePredict = async () => {
        if (!file) return alert(text.upload_image);

        setLoading(true);
        try {
            const res = await predictCrop(file);
            setResult(res);
        } catch {
            alert("Prediction failed");
        }
        setLoading(false);
    };

    return (
        <>
            <div className="card">
                <h2 className="section-title">📷 {text.upload_image}</h2>

                <div
                    style={{
                        border: "2px dashed #2e7d32",
                        padding: "20px",
                        textAlign: "center",
                        cursor: "pointer"
                    }}
                    onDragOver={e => e.preventDefault()}
                    onDrop={e => {
                        e.preventDefault();
                        handleFile(e.dataTransfer.files[0]);
                    }}
                    onClick={() => document.getElementById("fileInput").click()}
                >
                    {preview ? (
                        <img
                            src={preview}
                            alt="preview"
                            style={{ maxWidth: "200px", borderRadius: "8px" }}
                        />
                    ) : (
                        <p>Drag & drop leaf image or click to upload</p>
                    )}
                </div>

                <input
                    id="fileInput"
                    type="file"
                    hidden
                    accept="image/*"
                    onChange={e => handleFile(e.target.files[0])}
                />

                <br />

                <button onClick={handlePredict} disabled={loading}>
                    {loading ? "Analyzing..." : text.predict}
                </button>
            </div>

            {result && (
                <>
                    <Prediction data={result.prediction} />
                    <Remedies remedies={result.remedies} />
                    <MarketPrices prices={result.market_prices} />
                    <Schemes
                        central={result.central_schemes}
                        states={result.state_schemes}
                    />
                </>
            )}
        </>
    );
}
