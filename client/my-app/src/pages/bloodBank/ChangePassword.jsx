import React from 'react';
import { Box, Typography, Grid, FormControl, OutlinedInput, InputAdornment, IconButton, Button } from '@mui/material';
import { Visibility, VisibilityOff } from '@mui/icons-material';
import { Formik, Form, Field } from 'formik';
import * as Yup from 'yup';
import api from '../../Api_interceptor/Api_interceptor';
import toast from 'react-hot-toast';

const ChangePassword = () => {
    const [showPassword, setShowPassword] = React.useState(false);
    const handleClickShowPassword = () => setShowPassword((show) => !show);

    const [showPassword2, setShowPassword2] = React.useState(false);
    const handleClickShowPassword2 = () => setShowPassword2((show) => !show);

    const [showPassword3, setShowPassword3] = React.useState(false);
    const handleClickShowPassword3 = () => setShowPassword3((show) => !show);


    const handleMouseDownPassword = (event) => {
        event.preventDefault();
    };

    const validationSchema = Yup.object({
        password: Yup.string().required('Old Password is required'),
        newPassword: Yup.string().required('New Password is required'),
        confirmPassword: Yup.string()
            .oneOf([Yup.ref('newPassword'), null], 'Passwords must match')
            .required('Confirm Password is required'),
    });

    const initialValues = {
        password: '',
        newPassword: '',
        confirmPassword: ''
    };

    const handleSubmit = async (values, { resetForm }) => {
        await api.post('/account/change-password', values).then((res) => {
            toast.success(res.data?.data?.msg)
            resetForm();
        }).catch((err) => {
            console.log(err.response.data.data.msg)
        })
        console.log(values);
    };

    return (
        <Box className='bg_white br-10' sx={{ padding: '2% !important' }}>
            <Typography className='fs-24 fw-7 text-lightRed mb-1 pb-1'>Change Password</Typography>

            <Formik
                initialValues={initialValues}
                validationSchema={validationSchema}
                onSubmit={handleSubmit}
            >
                {({ errors, touched, handleChange }) => (
                    <Form>
                        <Grid container rowSpacing={3}>
                            <Grid item xs={12} sm={12} md={12} lg={12}>
                                <Typography className="fs-14 fw-6 text-dark mb-1">Old Password</Typography>
                                <FormControl variant="outlined" sx={{ width: '300px' }}>
                                    <OutlinedInput
                                        name="password"
                                        placeholder='password'
                                        type={showPassword ? 'text' : 'password'}

                                        onChange={handleChange}
                                        endAdornment={
                                            <InputAdornment position="end">
                                                <IconButton
                                                    aria-label="toggle password visibility"
                                                    onClick={handleClickShowPassword}
                                                    onMouseDown={handleMouseDownPassword}
                                                    edge="end"
                                                >
                                                    {showPassword ? <VisibilityOff /> : <Visibility />}
                                                </IconButton>
                                            </InputAdornment>
                                        }
                                    />
                                    {errors.password && touched.password ? (
                                        <Typography className='fs-12' color="error">{errors.password}</Typography>
                                    ) : null}
                                </FormControl>
                            </Grid>

                            <Grid item xs={12} sm={12} md={12} lg={12}>
                                <Typography className="fs-14 fw-6 text-dark mb-1">New Password</Typography>
                                <FormControl variant="outlined" sx={{ width: '300px' }}>
                                    <OutlinedInput
                                        name="newPassword"
                                        placeholder='password'
                                        type={showPassword2 ? 'text' : 'password'}
                                        onChange={handleChange}

                                        endAdornment={
                                            <InputAdornment position="end">
                                                <IconButton
                                                    aria-label="toggle password visibility"
                                                    onClick={handleClickShowPassword2}
                                                    onMouseDown={handleMouseDownPassword}
                                                    edge="end"
                                                >
                                                    {showPassword2 ? <VisibilityOff /> : <Visibility />}
                                                </IconButton>
                                            </InputAdornment>
                                        }
                                    />
                                    {errors.newPassword && touched.newPassword ? (
                                        <Typography className='fs-12' color="error">{errors.newPassword}</Typography>
                                    ) : null}
                                </FormControl>
                            </Grid>

                            <Grid item xs={12} sm={12} md={12} lg={12}>
                                <Typography className="fs-14 fw-6 text-dark mb-1">Confirm Password</Typography>
                                <FormControl variant="outlined" sx={{ width: '300px' }}>
                                    <OutlinedInput
                                        name="confirmPassword"
                                        placeholder='password'
                                        type={showPassword3 ? 'text' : 'password'}
                                        onChange={handleChange}

                                        endAdornment={
                                            <InputAdornment position="end">
                                                <IconButton
                                                    aria-label="toggle password visibility"
                                                    onClick={handleClickShowPassword3}
                                                    onMouseDown={handleMouseDownPassword}
                                                    edge="end"
                                                >
                                                    {showPassword3 ? <VisibilityOff /> : <Visibility />}
                                                </IconButton>
                                            </InputAdornment>
                                        }
                                    />
                                    {errors.confirmPassword && touched.confirmPassword ? (
                                        <Typography className='fs-12' color="error">{errors.confirmPassword}</Typography>
                                    ) : null}
                                </FormControl>
                            </Grid>
                        </Grid>
                        <Button type="submit" className='btn_standard text_capitalize mt-2' sx={{ width: '120px' }}>
                            Change
                        </Button>
                    </Form>
                )}
            </Formik>
        </Box>
    )
}

export default ChangePassword;
