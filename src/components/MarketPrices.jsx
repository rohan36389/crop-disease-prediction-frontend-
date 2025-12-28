export default function MarketPrices({ prices }) {
    if (!prices || !prices.prices || prices.prices.length === 0) {
        return (
            <div className="card">
                <h2 className="section-title">💰 Market Prices</h2>
                <p>Live government prices unavailable today.</p>
            </div>
        );
    }

    return (
        <div className="card">
            <h2 className="section-title">💰 Market Prices</h2>
            <p><b>Source:</b> {prices.source}</p>

            <table>
                <thead>
                    <tr>
                        <th>Market</th>
                        <th>State</th>
                        <th>Price (₹)</th>
                        <th>Date</th>
                    </tr>
                </thead>
                <tbody>
                    {prices.prices.map((p, i) => (
                        <tr key={i}>
                            <td>{p.market}</td>
                            <td>{p.state}</td>
                            <td>{p.price}</td>
                            <td>{p.date}</td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}
