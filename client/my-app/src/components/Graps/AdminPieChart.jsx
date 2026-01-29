import React, { useEffect, useRef } from "react";
import Chart from "chart.js/auto";
import { Typography } from "@mui/material";

function AdminPieChart({ counts, totalDonors }) {
    const chartRef = useRef(null);

    useEffect(() => {
        // Example data, replace these with your custom counts
        const customCounts = counts ? counts : [];
        const labels = [
            `Rejected`,
            `Requested`,
            `Pending`,
            `Approved`
        ];

        const data = {
            labels: labels,
            datasets: [{
                data: customCounts,
                backgroundColor: [
                    '#DC3545',
                    '#6C757D',
                    '#FFC107',
                    '#28A745'
                ],
                hoverOffset: 4,
            }]
        };

        const config = {
            type: 'doughnut',
            data: data,
            options: {
                responsive: true,
                plugins: {
                    legend: {
                        position: 'bottom', // Position legend at the bottom
                        labels: {
                            font: {
                                size: 16
                            },
                            color: "#333", // Change the color of the labels
                        }
                    },
                    title: {
                        display: true,
                        text: totalDonors ? totalDonors : 'Total Blood Banks'
                    }
                }
            },
        };

        const ctx = chartRef.current.getContext("2d");
        const myChart = new Chart(ctx, config);

        return () => {
            myChart.destroy();
        };
    }, [counts]);

    return (
        <div className="execution-chart-box">
            <canvas ref={chartRef} />
        </div>
    )
}

export default AdminPieChart;
