import { TextField } from "@mui/material";
import { forwardRef } from "react";

export const CustomDatePicker = forwardRef(({ value, onClick }, ref) => (
    <TextField
        fullWidth
        placeholder="MMM dd, YYYY"
        onClick={onClick}
        ref={ref}
        value={value}
        autoComplete="off"
        autoFocus={false}
    />

));


