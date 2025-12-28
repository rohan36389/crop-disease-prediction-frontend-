import { useEffect, useRef } from "react";
import Chart from "chart.js/auto";

export default function ConfidenceChart({ value }) {
    const canvasRef = useRef(null);

    useEffect(() => {
        if (!canvasRef.current) return;

        const chart = new Chart(canvasRef.current, {
            type: "doughnut",
            data: {
                labels: ["Confidence", "Remaining"],
                datasets: [
                    {
                        data: [value, 100 - value],
                        backgroundColor: ["#2e7d32", "#e0e0e0"],
                        borderWidth: 0
                    }
                ]
            },
            options: {
                plugins: {
                    legend: { display: false }
                }
            }
        });

        return () => chart.destroy();
    }, [value]);

    return (
        <div style={{ width: "200px", margin: "auto" }}>
            <canvas ref={canvasRef}></canvas>
        </div>
    );
}
