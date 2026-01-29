import { Box, Button, CircularProgress, FormControl, Grid, IconButton, InputAdornment, OutlinedInput, TextField, Typography } from '@mui/material';
import React, { useEffect, useState } from 'react';
import { useFormik } from 'formik';
import * as Yup from 'yup';
import Swal from 'sweetalert2';
import api from '../../Api_interceptor/Api_interceptor';
import toast from 'react-hot-toast';
import { useNavigate } from 'react-router-dom';
import { IMG_back_icon, IMG_Logo } from '../../helpers/Img_Constant';
import { Visibility, VisibilityOff } from '@mui/icons-material';

const Login = () => {
    const [showPassword, setShowPassword] = React.useState(false);

    const handleClickShowPassword = () => setShowPassword((show) => !show);
    const handleMouseDownPassword = (event) => {
        event.preventDefault();
    };

    const navigate = useNavigate()
    useEffect(() => {
        const type = JSON.parse(localStorage.getItem('user_details'))
        if (type?.role === 'bloodbank') {
            navigate('/blood-bank/dashboard')
        }
        if (type?.role === 'manager') {
            navigate('/admin/dashboard')
        }
        if (type?.role === 'admin') {
            navigate('/admin/dashboard')
        }

    }, []);

    const [loading, setLoading] = useState(false)
    const formik = useFormik({
        initialValues: {
            email: '',
            password: ''
        },
        validationSchema: Yup.object({
            email: Yup.string().email('Invalid email address').required('Email is required'),
            password: Yup.string().required('Password is required')
        }),
        onSubmit: async (values, { resetForm }) => {
            setLoading(true)
            await api.post('/auth/login', values).then((res) => {
                console.log(res.data.data.token)
                localStorage.setItem("token", res.data.data.token);
                localStorage.setItem(
                    "user_details",
                    JSON.stringify(res.data.data.user)
                );

                toast.success(res.data.data.msg)
                if (res.data.data.user.role === 'admin' || res.data.data.user.role === 'manager') {
                    navigate('/admin/dashboard')
                }
                if (res.data.data.user.role === 'bloodbank') {
                    navigate('/blood-bank/dashboard')
                }
                setLoading(false)
                resetForm();
            }).catch((err) => {
                toast.error(err.response.data.data.msg)
                setLoading(false)
            })

        }
    });

    return (
        <>
            <Grid container className='login'>
                <Grid item md={6} lg={6}   >
                    <Box className='login_back'>
                        <Box className='login_shade'>

                            <Box className='iten_text'>
                                <Box className='logo dflex'>
                                    <img src={IMG_Logo} alt="" width={35} className='me-1' />
                                    <Typography className='fs-32 font_marker text-white ms-2'>Save It</Typography>
                                </Box>
                                <Box className='inner'>

                                    <Typography className='font_marker text-white fs-24'>How registered a blood Bank</Typography>
                                    <Typography className='text-white fs-18 mt-3'>Use our convenient search tool or interactive map to find a donation center near you. Simply enter your location, and you'll be provided with a list of nearby centers where you can donate blood. Each center is equipped to ensure your donation experience is safe, comfortable, and efficient.</Typography>
                                    <Button className='btn_outlined side_btn'>Apply For Blood Bank</Button>
                                </Box>
                            </Box>
                        </Box>

                    </Box>
                </Grid>
                <Grid item sm={12} xs={12} md={6} lg={6}>
                    <Box className='login_main'>
                        <Box className='dflex back'>
                            <img src={IMG_back_icon} alt="" width={15}
                                onClick={() => navigate('/')}
                                className='c-pointer'
                            />
                            <Typography className='fs-18 fw-6 text-black ms-2'>Back</Typography>
                        </Box>
                        <Box className='item'>
                            <Typography className='text-black  fw-6 fs-24 mb-1'>Sign In Your Account</Typography>
                            <Grid container columnSpacing={2} rowSpacing={3}>

                                <Grid item sm={12} xs={12} md={12} lg={12} >
                                    <Typography className="fs-14 fw-6 text-dark mb-1">Email</Typography>
                                    <TextField
                                        fullWidth
                                        type='email'
                                        placeholder='Email'
                                        {...formik.getFieldProps('email')}
                                        error={formik.touched.email && Boolean(formik.errors.email)}
                                        helperText={formik.touched.email && formik.errors.email}
                                    />
                                </Grid>

                                <Grid item sm={12} xs={12} md={12} lg={12} >
                                    <Typography className="fs-14 fw-6 text-dark mb-1">Password</Typography>
                                    <FormControl variant="outlined" sx={{ width: '100%' }}>
                                        <OutlinedInput
                                            placeholder='password'
                                            id="outlined-adornment-password"
                                            {...formik.getFieldProps('password')}
                                            error={formik.touched.password && Boolean(formik.errors.password)}
                                            type={showPassword ? 'text' : 'password'}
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
                                    </FormControl>
                                    <Typography className="fs-12 ms-2 ps-2 text-lightRed">{formik.touched.password && formik.errors.password}</Typography>
                                    <Typography className="fs-12 fw-5 text-lightRed  mt-1 text-right c-pointer">Forgot Password?</Typography>
                                </Grid>

                                <Grid item sm={12} xs={12} md={12} lg={12} className='flex_content_end'>
                                    <Button
                                        className='btn_standard fw-5 fs-18 text_capitalize'
                                        variant='contained'
                                        type='submit'
                                        onClick={formik.handleSubmit}
                                    >
                                        {loading ? <CircularProgress /> : "Sign In"}
                                    </Button>
                                </Grid>

                            </Grid>
                        </Box>
                    </Box>
                </Grid>
            </Grid>

        </>
    );
};

export default Login;
