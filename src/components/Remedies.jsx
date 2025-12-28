export default function Remedies({ remedies }) {
    return (
        <div className="card">
            <h2 className="section-title">🌿 Remedy Recommendation</h2>

            <p><b>Disease:</b> {remedies.disease_name}</p>

            <h4>💊 Chemical</h4>
            {remedies.chemical.length ? (
                <ul>{remedies.chemical.map((c, i) => <li key={i}>{c}</li>)}</ul>
            ) : <p>No chemical treatment required</p>}

            <h4>🍀 Organic</h4>
            {remedies.organic.length ? (
                <ul>{remedies.organic.map((o, i) => <li key={i}>{o}</li>)}</ul>
            ) : <p>No organic treatment required</p>}

            <h4>🛡️ Prevention</h4>
            <ul>{remedies.prevention.map((p, i) => <li key={i}>{p}</li>)}</ul>
        </div>
    );
}
