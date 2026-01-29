import React, { useState } from 'react';
import ReactApexChart from 'react-apexcharts';

const AdminLineChart = (props) => {
    const { color, name, data } = props
    console.log(data)
    // Sample data for months
    const initialData = {
        monthDataSeries1: {
            prices: data,
            dates: [
                "Jan", "Feb", "March", "April", "May",
                "Jun", "July", "Aug", "Sep", "Oct",
                "Nov", "Dec"
            ]
        }
    };

    // Setting up state
    const [series] = useState([{
        name: name,
        data: initialData.monthDataSeries1.prices
    }]);

    const [options] = useState({
        chart: {
            type: 'area',


            zoom: {
                enabled: false
            },
            toolbar: {
                show: false
            }
        },

        dataLabels: {
            enabled: false
        },
        stroke: {
            curve: 'smooth',
            width: 1.5

        },
        colors: [`${color}`],
        labels: initialData.monthDataSeries1.dates,
        xaxis: {
            type: 'category',
            categories: initialData.monthDataSeries1.dates,
            labels: {
                show: false
            },
            axisBorder: {
                show: false // Hides the bottom x-axis line
            },
            axisTicks: {
                show: false // Hides the ticks on the x-axis
            }
        },
        yaxis: {
            labels: {
                show: false
            }
        },
        grid: {
            show: false
        },
        legend: {
            horizontalAlign: 'left'
        }
    });

    // Functional component returns JSX directly
    return (
        <>
            <div id="chart" style={{ marginTop: '-35px' }}>
                <ReactApexChart options={options} series={series} type="area" height={145} />
            </div>
            {/* <div id="html-dist"></div> */}
        </>
    );
};

export default AdminLineChart;
