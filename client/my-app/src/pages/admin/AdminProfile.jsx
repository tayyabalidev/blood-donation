import {
    Box,
    Button,
    Grid,
    TextField,
    Typography
} from '@mui/material';
import { useFormik } from 'formik';
import React, { useEffect, useState } from 'react';
import toast from 'react-hot-toast';
import PhoneInput from 'react-phone-input-2';
import 'react-phone-input-2/lib/style.css';
import * as Yup from 'yup';
import api from '../../Api_interceptor/Api_interceptor';
import { IMG_upload_icon } from '../../helpers/Img_Constant';

const AdminProfile = ({ setBloodbankUpdate, bloodbankUpdate }) => {

    const [loading, setLoading] = useState(false);
    const [role, setRole] = useState('')
    useEffect(() => {
        const storedData = JSON.parse(localStorage.getItem('user_details'));
        if (storedData) {
            setRole(storedData.role)
            formik.setValues({
                name: storedData.name || '',
                email: storedData.email || '',
                phone: storedData.phone || '',
                profile_url: storedData.profile_url ? { file: null, url: storedData.profile_url } : null
            });
        }
    }, []);
    const formik = useFormik({
        initialValues: {
            name: '',
            email: '',
            phone: '',
            profile_url: null
        },
        validationSchema: Yup.object({
            name: Yup.string().required('Name is required'),
            email: Yup.string().email('Invalid email address').required('Email is required'),
            phone: Yup.string().required('Phone Number is required'),
            profile_url: Yup.mixed().required('Profile Image is required')
        }),
        onSubmit: async (values) => {

            setLoading(true);
            const formData = new FormData();
            for (const key in values) {
                formData.append(key, values[key]);
            }
            console.log(formData)
            await api.post('/admin/update-profile', formData).then((res) => {
                localStorage.setItem(
                    "user_details",
                    JSON.stringify(res.data?.data?.updateProfile)
                );
                toast.success(res.data?.data?.msg)
                setBloodbankUpdate(!bloodbankUpdate)
                setLoading(false);
            }).catch((err) => {
                toast.error('Something went wrong');
                setLoading(false);
            });

        }
    });

    const handleFileChange = (event) => {
        const file = event.currentTarget.files[0];
        formik.setFieldValue('profile_url', file);
    };

    return (
        <>
            <>
                <Box className='donor_form bg_white br-10' sx={{ marginTop: '0px !important', padding: '2% !important' }}>
                    <form onSubmit={formik.handleSubmit}>
                        <Grid container columnSpacing={2} rowSpacing={3} >
                            <Grid item sm={12} xs={12} md={12} lg={12} >
                                <Typography className="fs-14 fw-6 text-dark mb-1">
                                    Image <span className='fs-12 fw-6 text-gray'>(jpg, jpeg, png)</span>
                                </Typography>
                                <Box
                                    className="drag-drop-box"
                                    sx={{
                                        border: '1px solid #C4C4C4',
                                        borderRadius: '12px',
                                        padding: '16px',
                                        textAlign: 'center',
                                        cursor: 'pointer',
                                        position: 'relative',
                                        backgroundColor: '#FFFFFF'
                                    }}
                                    onDrop={(e) => {
                                        e.preventDefault();
                                        const file = e.dataTransfer.files[0];
                                        handleFileChange({ currentTarget: { files: [file] } });
                                    }}
                                    onDragOver={(e) => e.preventDefault()}
                                >
                                    <input
                                        type="file"
                                        style={{
                                            opacity: 0,
                                            width: '100%',
                                            height: '100%',
                                            position: 'absolute',
                                            top: 0,
                                            left: 0,
                                            cursor: 'pointer',
                                        }}
                                        onChange={handleFileChange}
                                    />
                                    {!formik.values.profile_url || formik.values.profile_url === "/upload/default/default_img_usage.jpg" ? (
                                        <>
                                            <img src={IMG_upload_icon} alt="" />
                                            <Typography className="fs-14 text-gray" sx={{ color: '#C8CBD8 !important' }}>
                                                Browse and choose the files you want to
                                                <br />
                                                <span className="text-lightRed me-2 fw-5 ms-2">upload</span>
                                                from your computer
                                            </Typography>
                                        </>
                                    ) : (
                                        <Box sx={{ mb: 2 }}>
                                            <img
                                                src={formik.values.profile_url.url ? formik.values.profile_url.url : URL.createObjectURL(formik.values.profile_url)}
                                                alt="Preview"
                                                style={{ maxWidth: '100%', maxHeight: '150px', objectFit: 'contain' }}
                                            />
                                        </Box>
                                    )}
                                    {formik.values.profile_url && formik.values.profile_url !== "/upload/default/default_img_usage.jpg" && (
                                        <Box sx={{ mt: 2, display: 'flex', justifyContent: 'center', gap: '10px' }}>
                                            <Button
                                                variant="outlined"
                                                className="text_capitalize br-50"
                                                color="error"
                                                onClick={() => formik.setFieldValue('profile_url', null)}
                                                disabled={!formik.values.profile_url}
                                            >
                                                Remove
                                            </Button>
                                        </Box>
                                    )}
                                </Box>


                                {formik.touched.profile_url && formik.errors.profile_url ? (
                                    <Typography className="fs-12 pt-1 text-lightRed" color="error">
                                        {formik.errors.profile_url}
                                    </Typography>
                                ) : null}
                            </Grid>

                            <Grid item sm={12} xs={12} md={6} lg={6} >
                                <Typography className="fs-14 fw-6 text-dark mb-1">Name </Typography>
                                <TextField
                                    fullWidth
                                    type='text'
                                    placeholder='Blood Bank Name'
                                    {...formik.getFieldProps('name')}
                                    error={formik.touched.name && Boolean(formik.errors.name)}
                                    helperText={formik.touched.name && formik.errors.name}
                                />
                            </Grid>


                            <Grid item sm={12} xs={12} md={6} lg={6} >
                                <Typography className="fs-14 fw-6 text-dark mb-1">Email</Typography>
                                <TextField
                                    disabled
                                    fullWidth
                                    type='email'
                                    placeholder='Email'
                                    {...formik.getFieldProps('email')}
                                    error={formik.touched.email && Boolean(formik.errors.email)}
                                    helperText={formik.touched.email && formik.errors.email}
                                />
                            </Grid>

                            <Grid item sm={12} xs={12} md={4} lg={4} >
                                <Typography className="fs-14 fw-6 text-dark mb-1">Phone Number</Typography>
                                <PhoneInput

                                    country={'pk'}
                                    value={formik.values.phone}
                                    onChange={phone => formik.setFieldValue('phone', phone)}
                                />
                                {formik.touched.phone && formik.errors.phone ? (
                                    <Typography className="fs-12 pt-1 text-lightRed" color="error">{formik.errors.phone}</Typography>
                                ) : null}
                            </Grid>
                            <Grid item sm={12} xs={12} md={4} lg={4} >
                                <Typography className="fs-14 fw-6 text-dark mb-1">Role</Typography>
                                <TextField
                                    disabled
                                    fullWidth
                                    value={role}
                                />
                            </Grid>

                            <Grid item sm={12} xs={12} md={4} lg={4} className='flex_content_end'>
                                <Button className='btn_standard fw-7 fs-20 text_capitalize' variant='contained' type="submit">
                                    {
                                        loading ? 'wait...' : 'Save Changes'
                                    }
                                </Button>
                            </Grid>
                        </Grid>
                    </form>
                </Box>
            </>

        </>
    );
};

export default AdminProfile;
