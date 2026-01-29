import {
    Button,
    FormControl,
    Grid,
    MenuItem,
    OutlinedInput,
    Select,
    TextareaAutosize,
    TextField,
    Typography
} from "@mui/material";
import { useFormik } from 'formik';
import React, { useState } from 'react';
import * as yup from 'yup';
import api from "../../Api_interceptor/Api_interceptor";
import toast from "react-hot-toast";
import PhoneInput from 'react-phone-input-2';
import 'react-phone-input-2/lib/style.css';

const ITEM_HEIGHT = 48;
const ITEM_PADDING_TOP = 8;
const MenuProps = {
    PaperProps: {
        style: {
            maxHeight: ITEM_HEIGHT * 5.5 + ITEM_PADDING_TOP,
            width: 250,
        },
    },
};

const validationSchema = yup.object({
    name: yup.string().required("Name is required"),
    phone: yup.string().required("Phone is required"),
    email: yup.string().email("Enter a valid email").required("Email is required"),
    role: yup.string().required("Role is required"),
    description: yup.string().required("Description is required").min(10, "Description should be at least 10 characters")
});

export const SupportForm = () => {

    const [isFocused, setIsFocused] = useState(false);
    const [loading, setLoading] = useState(false)
    const formik = useFormik({
        initialValues: {
            name: '',
            email: '',
            phone: '',
            role: '',
            description: '',
        },
        validationSchema: validationSchema,
        onSubmit: async (values, { resetForm }) => {
            setLoading(true)
            console.log(values);
            await api.post('/submit_complain', values).then((res) => {
                setLoading(false)
                resetForm()
                toast.success(res.data.data.msg)
            }).catch((err) => {
                toast.error(err.response.data.data.msg)
                setLoading(false)
            })
        }
    });

    const focusStyle = {
        borderColor: "#3B295D",
        outline: "none",
    };

    return (

        <Grid xs={12} sm={12} md={8} lg={8} className="form">
            <form onSubmit={formik.handleSubmit}>
                <Grid container columnSpacing={2} rowSpacing={3} className="mt-1">
                    <Grid item sm={12} xs={12} md={12} lg={12}>
                        <Typography className="fs-36 fw-7 text-dark mb-2">
                            Information
                        </Typography>
                        <Typography className="fs-14 fw-6 text-dark mb-1">
                            Name
                        </Typography>
                        <TextField
                            fullWidth
                            type="text"
                            placeholder="Name"
                            name="name"
                            value={formik.values.name}
                            onChange={formik.handleChange}
                            onBlur={formik.handleBlur}
                            error={formik.touched.name && Boolean(formik.errors.name)}
                            helperText={formik.touched.name && formik.errors.name}
                        />
                    </Grid>

                    <Grid item sm={12} xs={12} md={12} lg={12}>
                        <Typography className="fs-14 fw-6 text-dark mb-1">
                            Email
                        </Typography>
                        <TextField
                            fullWidth
                            type="email"
                            placeholder="Email"
                            name="email"
                            value={formik.values.email}
                            onChange={formik.handleChange}
                            onBlur={formik.handleBlur}
                            error={formik.touched.email && Boolean(formik.errors.email)}
                            helperText={formik.touched.email && formik.errors.email}
                        />
                    </Grid>

                    <Grid item sm={12} xs={12} md={12} lg={12}>
                        <Typography className="fs-14 fw-6 text-dark mb-1">
                            Phone
                        </Typography>

                        <PhoneInput
                            country={'pk'}
                            value={formik.values.phone}
                            onChange={phone => formik.setFieldValue('phone', phone)}

                        />
                        {formik.touched.phone && formik.errors.phone ? (
                            <Typography className="fs-12 pt-1 text-lightRed" color="error">{formik.errors.phone}</Typography>
                        ) : null}
                    </Grid>

                    <Grid item sm={12} xs={12} md={12} lg={12}>
                        <Typography className="fs-14 fw-6 text-dark mb-1">
                            Select role
                        </Typography>
                        <FormControl fullWidth>
                            <Select
                                className="bg_white"
                                fullWidth
                                displayEmpty
                                name="role"
                                value={formik.values.role}
                                onChange={formik.handleChange}
                                onBlur={formik.handleBlur}
                                input={<OutlinedInput />}
                                MenuProps={MenuProps}
                                error={formik.touched.role && Boolean(formik.errors.role)}
                            >
                                <MenuItem disabled value="">
                                    <span>Select</span>
                                </MenuItem>
                                <MenuItem value="bloodbank">Blood Bank</MenuItem>
                                <MenuItem value="donor">Donor</MenuItem>
                                <MenuItem value="patient">Patient</MenuItem>
                            </Select>
                            {formik.touched.role && formik.errors.role && (
                                <Typography color="error" className='fs-12'>{formik.errors.role}</Typography>
                            )}
                        </FormControl>
                    </Grid>

                    <Grid item sm={12} xs={12} md={12} lg={12}>
                        <Typography className="fs-14 fw-6 text-dark mb-1">
                            Describe your problem
                        </Typography>
                        <TextareaAutosize
                            className="bg_white textarea"
                            placeholder="Describe your problem"
                            name="description"
                            minRows={7}
                            maxRows={7}
                            style={isFocused ? focusStyle : {}}
                            value={formik.values.description}
                            onChange={formik.handleChange}
                            onFocus={() => setIsFocused(true)}
                            onBlur={(e) => {
                                setIsFocused(false);
                                formik.handleBlur(e);
                            }}
                        />
                        {formik.touched.description && formik.errors.description && (
                            <Typography color="error" className='fs-12'>{formik.errors.description}</Typography>
                        )}
                    </Grid>

                    <Grid item sm={12} xs={12} md={6} lg={6} className="float-left">
                        <Button
                            className="btn_standard fw-7 fs-20 text_capitalize"
                            variant="contained"
                            type="submit"
                        >
                            {loading ? 'Wait...' : 'Submit'}
                        </Button>
                    </Grid>
                </Grid>
            </form>
        </Grid >

    );
};
