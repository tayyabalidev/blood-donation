import React, { useState } from 'react';
import CloseIcon from '@mui/icons-material/Close';
import { Box, Button, FormControl, Grid, MenuItem, Modal, OutlinedInput, Select, TextareaAutosize, TextField, Typography } from '@mui/material';
import PhoneInput from 'react-phone-input-2';
import { useFormik } from 'formik';
import * as Yup from 'yup';
import api from '../../Api_interceptor/Api_interceptor';
import Swal from 'sweetalert2';
import toast from 'react-hot-toast';

const AddManager = (props) => {
    const { handleCloseModal, openModal, setManagers, managers } = props;
    const [isFocused, setIsFocused] = useState(false);

    const focusStyle = {
        borderColor: '#3B295D',
        outline: 'none',
    };

    // Yup validation schema
    const validationSchema = Yup.object({
        name: Yup.string().required('Name is required'),
        email: Yup.string().email('Invalid email address').required('Email is required'),
        password: Yup.string().min(6, 'Password must be at least 6 characters').required('Password is required'),
        phone: Yup.string().required('Phone is required'),
        gender: Yup.string().required('Gender is required'),
        address: Yup.string().required('Address is required'),
    });

    // Formik setup
    const formik = useFormik({
        initialValues: {
            name: '',
            email: '',
            password: '',
            phone: '',
            gender: '',
            address: '',
        },
        validationSchema: validationSchema,
        onSubmit: async (values, { resetForm }) => {
            await api.post('/admin/add_manager', values).then((res) => {
                const newManager = {
                    ...values,
                    manager_status: 'active',
                };
                setManagers([...managers, newManager]);
                Swal.fire({
                    title: "Added Manager",
                    text: res.data.data.msg,
                    icon: "success"
                });
                resetForm();
            }).catch((err) => {
                toast.error(err.response.data.data.msg)
            })

            handleCloseModal();
        },
    });

    return (
        <>
            <Modal
                open={openModal}
                onClose={handleCloseModal}
                aria-labelledby="modal-modal-title"
                aria-describedby="modal-modal-description"
                className='modalWindow'
            >
                <Box className='bg_gray appoinmentModal' sx={{ width: '55%' }}>
                    <form onSubmit={formik.handleSubmit}>
                        <Box className='flex_space_between'>
                            <Typography variant='h5' className='fw-7'>Add Manager</Typography>
                            <Typography className='c-pointer' onClick={handleCloseModal}>
                                <CloseIcon />
                            </Typography>
                        </Box>
                        <Grid container columnSpacing={1} rowSpacing={1} className='mt-1'>
                            <Grid item sm={12} xs={12} md={6} lg={6}>
                                <Typography className="fs-14 fw-6 text-dark mb-1">Name</Typography>
                                <TextField
                                    fullWidth
                                    type='text'
                                    placeholder='Name'
                                    {...formik.getFieldProps('name')}
                                    error={formik.touched.name && Boolean(formik.errors.name)}
                                    helperText={formik.touched.name && formik.errors.name}
                                />
                            </Grid>
                            <Grid item sm={12} xs={12} md={6} lg={6}>
                                <Typography className="fs-14 fw-6 text-dark mb-1">Email</Typography>
                                <TextField
                                    fullWidth
                                    type='text'
                                    placeholder='Email'
                                    {...formik.getFieldProps('email')}
                                    error={formik.touched.email && Boolean(formik.errors.email)}
                                    helperText={formik.touched.email && formik.errors.email}
                                />
                            </Grid>
                            <Grid item sm={12} xs={12} md={4} lg={4}>
                                <Typography className="fs-14 fw-6 text-dark mb-1">Password</Typography>
                                <TextField
                                    fullWidth
                                    type='password'
                                    placeholder='Password'
                                    {...formik.getFieldProps('password')}
                                    error={formik.touched.password && Boolean(formik.errors.password)}
                                    helperText={formik.touched.password && formik.errors.password}
                                />
                            </Grid>

                            <Grid item sm={12} xs={12} md={4} lg={4}>
                                <Typography className="fs-14 fw-6 text-dark mb-1">Phone</Typography>
                                <PhoneInput
                                    country={'pk'}
                                    value={formik.values.phone}
                                    onChange={(phone) => formik.setFieldValue('phone', phone)}
                                    inputStyle={{ width: '100%' }}

                                />
                                {formik.touched.phone && formik.errors.phone ? (
                                    <Typography className="fs-12 pt-1 text-lightRed" color="error">{formik.errors.phone}</Typography>
                                ) : null}
                            </Grid>
                            <Grid item sm={12} xs={12} md={4} lg={4}>
                                <Typography className="fs-14 fw-6 text-dark mb-1">Gender</Typography>
                                <FormControl fullWidth>
                                    <Select
                                        className='bg_white'
                                        input={<OutlinedInput />}
                                        {...formik.getFieldProps('gender')}
                                        error={formik.touched.gender && Boolean(formik.errors.gender)}
                                    >
                                        <MenuItem value='' disabled>Select gender</MenuItem>
                                        <MenuItem value='male'>Male</MenuItem>
                                        <MenuItem value='female'>Female</MenuItem>
                                    </Select>
                                </FormControl>
                                {formik.touched.gender && formik.errors.gender ? (
                                    <Typography className="fs-12 pt-1 text-lightRed" color="error">{formik.errors.gender}</Typography>
                                ) : null}
                            </Grid>
                            <Grid item sm={12} xs={12} md={12} lg={12}>
                                <Typography className="fs-14 fw-6 text-dark mb-1">Address</Typography>
                                <TextareaAutosize
                                    className='bg_white textarea'
                                    placeholder='Address'
                                    {...formik.getFieldProps('address')}
                                    onFocus={() => setIsFocused(true)}
                                    onBlur={() => setIsFocused(false)}
                                    style={isFocused ? focusStyle : {}}
                                    minRows={7}
                                    maxRows={7}
                                />
                                {formik.touched.address && formik.errors.address ? (
                                    <Typography className="fs-12 pt-1 text-lightRed" color="error">{formik.errors.address}</Typography>
                                ) : null}
                            </Grid>
                        </Grid>
                        <Box className='flex_space_between mt-2'>
                            <Button
                                onClick={handleCloseModal}
                                className='btn_outlined fw-6 text_capitalize'
                                sx={{ width: '120px' }}
                            >
                                Cancel
                            </Button>
                            <Button
                                type="submit"
                                className='btn_standard fw-6 text_capitalize'
                                sx={{ width: '120px' }}
                            >
                                Add
                            </Button>
                        </Box>
                    </form>
                </Box>
            </Modal>
        </>
    );
}

export default AddManager;
