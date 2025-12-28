export default function Schemes({ central, states }) {
    return (
        <div className="card">
            <h2 className="section-title">🏛️ Government Schemes</h2>

            <h3>Central Government</h3>
            <ul>
                {central.map((s, i) => (
                    <li key={i}>
                        <b>{s.name}</b> – {s.description} <br />
                        <i>{s.benefit}</i> <br />
                        <a href={s.website} target="_blank">Official Website</a>
                    </li>
                ))}
            </ul>

            <h3>State Government</h3>
            {Object.keys(states).map(state => (
                <div key={state}>
                    <h4>{state}</h4>
                    <ul>
                        {states[state].map((s, i) => (
                            <li key={i}>
                                <b>{s.name}</b> – {s.description} <br />
                                <i>{s.benefit}</i> <br />
                                <a href={s.website} target="_blank">Official Website</a>
                            </li>
                        ))}
                    </ul>
                </div>
            ))}
        </div>
    );
}
