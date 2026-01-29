import { getMonth, getYear } from "date-fns";
import React from "react";

const range = (start, end, step) => {
    return Array.from({ length: Math.floor((end - start) / step) + 1 }, (_, i) => start + i * step);
};
const years = range(1980, getYear(new Date()) + 1, 1);
const months = [
    "January",
    "February",
    "March",
    "April",
    "May",
    "June",
    "July",
    "August",
    "September",
    "October",
    "November",
    "December",
];


const CustomDatePickerHeader = ({
    date,
    changeYear,
    changeMonth,
    decreaseMonth,
    increaseMonth,
    prevMonthButtonDisabled,
    nextMonthButtonDisabled,

}) => {
    return (
        <div
            style={{
                margin: 10,
                display: "flex",
                justifyContent: "center",
            }}
        >
            {/* <button type='button' onClick={decreaseMonth} disabled={prevMonthButtonDisabled}>
                {"<"}
            </button> */}
            <select
                value={getYear(date)}
                onChange={({ target: { value } }) => changeYear(value)}
                style={{
                    padding: ' 3px 6px',
                    borderRadius: '8px 0px 0px 8px',
                    borderRight: '0px',
                }}
            >
                {years.map((option) => (
                    <option key={option} value={option}>
                        {option}
                    </option>
                ))}
            </select>

            <select
                value={months[getMonth(date)]}
                onChange={({ target: { value } }) =>
                    changeMonth(months.indexOf(value))
                }

                style={{
                    padding: ' 3px 0px 3px 6px',
                    borderRadius: '0px 8px 8px 0px',
                    borderLeft: '0px',
                }}
            >
                {months.map((option) => (
                    <option key={option} value={option}>
                        {option}
                    </option>
                ))}
            </select>
            {/* 
            <button type='button' onClick={increaseMonth} disabled={nextMonthButtonDisabled}>
                {">"}
            </button> */}
        </div>
    );
};

export default CustomDatePickerHeader;
