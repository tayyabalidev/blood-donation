import React, { useEffect, useRef } from "react";
import Chart from "chart.js/auto";
import { Typography } from "@mui/material";
function AdminBankDetailChart({ monthlyDonors, monthlyPatient }) {
    console.log(monthlyPatient[0])
    const chartRef = useRef(null);

    useEffect(() => {
        const labels = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'Octuber', 'November', 'December'];
        const data = {
            labels: labels,
            datasets: [
                {
                    label: 'Patients',
                    data: monthlyPatient[0],
                    borderColor: '#A155B9',
                    backgroundColor: '#E697FF',
                    borderWidth: 2,
                    borderRadius: 10,
                    borderSkipped: false,
                },
                {
                    label: 'Donors',
                    // data: [5, 6, 7, 8, 2, 4, 7, 8, 3, 12, 4, 2],
                    data: monthlyDonors,
                    borderColor: '#F765A3',
                    backgroundColor: '#FFA5CB',
                    borderWidth: 2,
                    borderRadius: 10,
                    borderSkipped: false,
                }
            ]
        };
        const options = {
            responsive: true,
            plugins: {
                legend: {
                    position: 'bottom',
                },
            }
        }
        const config = {
            type: "bar",
            data: data,
            options: options
        };

        const ctx = chartRef.current.getContext("2d");
        const myChart = new Chart(ctx, config);
        return () => {
            myChart.destroy();
        };
    }, []);

    return (
        <div className="execution-chart-box ">
            <Typography className="fs-36 fw-7 mt-2">Overview</Typography>
            <canvas ref={chartRef} className="mt-2" />
        </div>
    )

}
export default AdminBankDetailChart;
