import ConfidenceChart from "./ConfidenceChart";

export default function Prediction({ data }) {
    return (
        <div className="card">
            <h2 className="section-title">🧠 Prediction</h2>

            <p><b>Disease:</b> {data.label}</p>
            <p><b>Confidence:</b> {data.confidence}%</p>

            <ConfidenceChart value={data.confidence} />
        </div>
    );
}
