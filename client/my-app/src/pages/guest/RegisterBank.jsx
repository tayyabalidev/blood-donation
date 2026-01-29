import {
    Box,
    Button,
    Container,
    FormControlLabel,
    Grid,
    Radio,
    RadioGroup,
    TextField,
    Typography
} from '@mui/material';
import { useFormik } from 'formik';
import { debounce } from 'lodash';
import React, { useCallback, useState } from 'react';
import DatePicker from 'react-datepicker';
import toast from 'react-hot-toast';
import PhoneInput from 'react-phone-input-2';
import 'react-phone-input-2/lib/style.css';
import Swal from 'sweetalert2';
import * as Yup from 'yup';
import api from '../../Api_interceptor/Api_interceptor';
import AccordionUsage from '../../components/guest/Accordion';
import { CustomDatePicker } from '../../Customization/CustomDatePicker';
import CustomDatePickerHeader from '../../Customization/CustomDatePickerHeader';
import { IMG_upload_icon } from '../../helpers/Img_Constant';
import Footer from '../../layout/guest/Footer';
import Navbar from '../../layout/guest/Navbar';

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

const RegisterBank = () => {

    const [loading, setLoading] = useState(false);
    const formik = useFormik({
        initialValues: {
            name: '',
            address: '',
            ownership: '',
            license_no: '',
            license_date: null,
            license_validity: null,
            email: '',
            phone: '',
            bank_status: '',
            bank_owner: '',
            bank_owner_email: '',
            bank_owner_phone: '',
            profile_url: null
        },
        validationSchema: Yup.object({
            name: Yup.string().required('Blood Bank Name is required'),
            address: Yup.string().required('Blood Bank Address is required'),
            ownership: Yup.string().required('Ownership is required'),
            license_no: Yup.string().required('License Number is required'),
            license_date: Yup.date().required('License Date is required'),
            license_validity: Yup.date()
                .min(Yup.ref('license_date'), 'License Validity must be after License Date')
                .required('License Validity is required'),
            email: Yup.string().email('Invalid email address').required('Email is required'),
            phone: Yup.string().required('Phone Number is required'),
            bank_status: Yup.string().required('Bank Status is required'),
            bank_owner: Yup.string().required('Owner Name is required'),
            bank_owner_email: Yup.string().email('Invalid email address').required('Owner Email is required'),
            bank_owner_phone: Yup.string().required('Owner Phone Number is required'),
            profile_url: Yup.mixed().required('Profile Image is required')
        }),
        onSubmit: async (values, { resetForm }) => {
            setLoading(true);
            const formData = new FormData();
            for (const key in values) {
                formData.append(key, values[key]);
            }

            await api.post('/auth/register_bloodbank', formData, {
                headers: {
                    'Content-Type': 'multipart/form-data'
                }
            }).then((res) => {
                Swal.fire({
                    title: "Request Submitted",
                    text: res.data.data.msg,
                    icon: "success"
                });
                resetForm();
                setLoading(false);
            }).catch((err) => {
                toast.error('Something went wrong');
                setLoading(false);
            });
            console.log(values);
        }
    });

    const handleFileChange = (event) => {
        const file = event.currentTarget.files[0];
        formik.setFieldValue('profile_url', file);
    };

    const debouncedHandleChange = useCallback(
        debounce((field, value) => {
            formik.setFieldValue(field, value);
        }, 300),
        []
    );

    const handleBlur = (field) => () => {
        formik.setFieldTouched(field, true);
    };


    return (
        <>
            <Box className='layout_guest bank_main'>
                <Container >
                    <Navbar />
                    <Box >
                        <Typography className='fw-7 fs-48 mb-4 text-white'>Apply For Blood Bank</Typography>
                    </Box>
                </Container>
            </Box>

            <Container>
                <Box className='donor_form bg_gray'>
                    <Typography className='fw-7 text-lightRed fs-36'>Blood Bank Information</Typography>

                    <form onSubmit={formik.handleSubmit}>
                        <Grid container columnSpacing={2} rowSpacing={3} className='mt-1'>
                            <Grid item sm={12} xs={12} md={12} lg={12} >
                                <Typography className="fs-14 fw-6 text-dark mb-1">
                                    Image <span className='fs-12 fw-6 text-gray'>(jpg, jpeg, png)</span>
                                </Typography>
                                <Box
                                    className='drag-drop-box'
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
                                        type='file'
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
                                    {formik.values.profile_url ? (
                                        <Box sx={{ mb: 2 }}>
                                            <img
                                                src={URL.createObjectURL(formik.values.profile_url)}
                                                alt="Preview"
                                                style={{ maxWidth: '100%', maxHeight: '150px', objectFit: 'contain' }}
                                            />
                                        </Box>
                                    ) : (<>
                                        <img src={IMG_upload_icon} alt="" />
                                        <Typography className="fs-14 text-gray" sx={{ color: '#C8CBD8 !important' }}>Browse and chose the files you want to
                                            <br />
                                            <spam className='text-lightRed me-2 fw-5 ms-2'>upload</spam>
                                            from your computer</Typography>
                                    </>

                                    )}
                                    {
                                        formik.values.profile_url && (
                                            <>
                                                <Box sx={{ mt: 2, display: 'flex', justifyContent: 'center', gap: '10px' }}>
                                                    <Button
                                                        variant="outlined"
                                                        className='text_capitalize br-50'
                                                        color="error"
                                                        onClick={() => formik.setFieldValue('profile_url', null)}
                                                        disabled={!formik.values.profile_url}
                                                    >
                                                        Remove
                                                    </Button>
                                                    {/* <Button
                                                        variant="outlined"
                                                        className='text_capitalize br-50'
                                                        component="label"
                                                        sx={{ color: '#B32346 !important', borderColor: '#B32346 !important' }}
                                                        onClick={() => document.querySelector('input[type="file"]').click()}
                                                    >
                                                        Change
                                                        <input
                                                            type="file"
                                                            hidden
                                                            onChange={handleFileChange}
                                                        />
                                                    </Button> */}
                                                </Box>
                                            </>
                                        )
                                    }

                                </Box>
                                {formik.touched.profile_url && formik.errors.profile_url ? (
                                    <Typography className="fs-12 pt-1 text-lightRed" color="error">
                                        {formik.errors.profile_url}
                                    </Typography>
                                ) : null}
                            </Grid>

                            <Grid item sm={12} xs={12} md={5} lg={5} >
                                <Typography className="fs-14 fw-6 text-dark mb-1">Name of Blood Bank</Typography>
                                <TextField
                                    fullWidth
                                    type='text'
                                    placeholder='Blood Bank Name'
                                    // {...formik.getFieldProps('name')}
                                    onChange={(e) => debouncedHandleChange('name', e.target.value)}
                                    onBlur={handleBlur('name')}
                                    error={formik.touched.name && Boolean(formik.errors.name)}
                                    helperText={formik.touched.name && formik.errors.name}
                                />
                            </Grid>

                            <Grid item sm={12} xs={12} md={7} lg={7} >
                                <Typography className="fs-14 fw-6 text-dark mb-1">Address of Blood Bank</Typography>
                                <TextField
                                    fullWidth
                                    type='text'
                                    placeholder='Blood Bank Address'
                                    // {...formik.getFieldProps('address')}
                                    onChange={(e) => debouncedHandleChange('address', e.target.value)}
                                    onBlur={handleBlur('address')}
                                    error={formik.touched.address && Boolean(formik.errors.address)}
                                    helperText={formik.touched.address && formik.errors.address}
                                />
                            </Grid>

                            <Grid item md={6} lg={6} xs={12} sm={12} >
                                <Typography className="fs-14 fw-6 text-dark mt-1">Ownership</Typography>
                            </Grid>
                            <Grid item md={6} lg={6} xs={12} sm={12} >
                                <RadioGroup
                                    aria-labelledby="demo-row-radio-buttons-group-label"
                                    name="ownership"
                                    {...formik.getFieldProps('ownership')}
                                    row
                                >
                                    <FormControlLabel
                                        value="Govt"
                                        control={<Radio sx={{ "&.Mui-checked": { color: "#007BFF" } }} />}
                                        label={<Typography className="fs-14 pt-1 text-dark">Govt</Typography>}
                                    />
                                    <FormControlLabel
                                        value="Private"
                                        control={<Radio sx={{ "&.Mui-checked": { color: "#007BFF" } }} />}
                                        label={<Typography className="fs-14 pt-1 text-dark">Private</Typography>}
                                    />
                                    <FormControlLabel
                                        value="Partnership"
                                        control={<Radio sx={{ "&.Mui-checked": { color: "#007BFF" } }} />}
                                        label={<Typography className="fs-14 pt-1 text-dark">Partnership</Typography>}
                                    />
                                    <FormControlLabel
                                        value="Charitable"
                                        control={<Radio sx={{ "&.Mui-checked": { color: "#007BFF" } }} />}
                                        label={<Typography className="fs-14 pt-1 text-dark">Charitable</Typography>}
                                    />
                                </RadioGroup>
                                {formik.touched.ownership && formik.errors.ownership ? (
                                    <Typography className="fs-12 pt-1 text-lightRed" color="error">{formik.errors.ownership}</Typography>
                                ) : null}
                            </Grid>

                            <Grid item sm={12} xs={12} md={4} lg={4} >
                                <Typography className="fs-14 fw-6 text-dark mb-1">License Number</Typography>
                                <TextField
                                    fullWidth
                                    type='text'
                                    placeholder='xxxxxxxxxx'
                                    // {...formik.getFieldProps('license_no')}
                                    onChange={(e) => debouncedHandleChange('license_no', e.target.value)}
                                    onBlur={handleBlur('license_no')}
                                    error={formik.touched.license_no && Boolean(formik.errors.license_no)}
                                    helperText={formik.touched.license_no && formik.errors.license_no}
                                />
                            </Grid>
                            <Grid item sm={12} xs={12} md={4} lg={4} >
                                <Typography className="fs-14 fw-6 text-dark mb-1">License Date</Typography>
                                <DatePicker
                                    selected={formik.values.license_date}
                                    onChange={date => formik.setFieldValue('license_date', date)}
                                    customInput={<CustomDatePicker />}
                                    dateFormat='MMM d,YYYY'
                                    className='c-pointer w-100'
                                    renderCustomHeader={(props) => (
                                        <CustomDatePickerHeader {...props} />
                                    )}
                                />
                                {formik.touched.license_date && formik.errors.license_date ? (
                                    <Typography className="fs-12 pt-1 text-lightRed" color="error">{formik.errors.license_date}</Typography>
                                ) : null}
                            </Grid>

                            <Grid item sm={12} xs={12} md={4} lg={4} >
                                <Typography className="fs-14 fw-6 text-dark mb-1">Validity of license</Typography>
                                <DatePicker
                                    selected={formik.values.license_validity}
                                    onChange={date => formik.setFieldValue('license_validity', date)}
                                    customInput={<CustomDatePicker />}
                                    dateFormat='MMM d,YYYY'
                                    className='c-pointer w-100'
                                    minDate={formik.values.license_date}
                                    renderCustomHeader={(props) => (
                                        <CustomDatePickerHeader {...props} />
                                    )}
                                />
                                {formik.touched.license_validity && formik.errors.license_validity ? (
                                    <Typography className="fs-12 pt-1 text-lightRed" color="error">{formik.errors.license_validity}</Typography>
                                ) : null}
                            </Grid>

                            <Grid item sm={12} xs={12} md={6} lg={6} >
                                <Typography className="fs-14 fw-6 text-dark mb-1">Email</Typography>
                                <TextField
                                    fullWidth
                                    type='email'
                                    placeholder='Email'
                                    // {...formik.getFieldProps('email')}
                                    onChange={(e) => debouncedHandleChange('email', e.target.value)}
                                    onBlur={handleBlur('email')}
                                    error={formik.touched.email && Boolean(formik.errors.email)}
                                    helperText={formik.touched.email && formik.errors.email}
                                />
                            </Grid>

                            <Grid item sm={12} xs={12} md={6} lg={6} >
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

                            <Grid item md={4} lg={4} xs={12} sm={12} >
                                <Typography className="fs-14 fw-6 text-dark mt-1">Bank Status</Typography>
                            </Grid>
                            <Grid item md={8} lg={8} xs={12} sm={12} className='flex_content_end' >
                                <RadioGroup
                                    aria-labelledby="demo-row-radio-buttons-group-label"
                                    name="bank_status"
                                    {...formik.getFieldProps('bank_status')}
                                    row
                                >
                                    <FormControlLabel
                                        value="Stand alone Blood bank"
                                        control={<Radio sx={{ "&.Mui-checked": { color: "#007BFF" } }} />}
                                        label={<Typography className="fs-14 pt-1 text-dark">Stand alone Blood bank</Typography>}
                                    />
                                    <FormControlLabel
                                        value="Blood bank attached to Hospital"
                                        control={<Radio sx={{ "&.Mui-checked": { color: "#007BFF" } }} />}
                                        label={<Typography className="fs-14 pt-1 text-dark">Blood bank attached to Hospital</Typography>}
                                    />
                                    <FormControlLabel
                                        value="RBTC"
                                        control={<Radio sx={{ "&.Mui-checked": { color: "#007BFF" } }} />}
                                        label={<Typography className="fs-14 pt-1 text-dark">RBTC</Typography>}
                                    />
                                    {formik.touched.bank_status && formik.errors.bank_status ? (
                                        <Typography className="fs-12 pt-1 text-lightRed" color="error">{formik.errors.bank_status}</Typography>
                                    ) : null}
                                </RadioGroup>

                            </Grid>

                            <Grid item sm={12} xs={12} md={4} lg={4} >
                                <Typography className="fs-14 fw-6 text-dark mb-1">Blood Bank Owner Name</Typography>
                                <TextField
                                    fullWidth
                                    type='text'
                                    placeholder='Name'
                                    // {...formik.getFieldProps('bank_owner')}
                                    onChange={(e) => debouncedHandleChange('bank_owner', e.target.value)}
                                    onBlur={handleBlur('bank_owner')}
                                    error={formik.touched.bank_owner && Boolean(formik.errors.bank_owner)}
                                    helperText={formik.touched.bank_owner && formik.errors.bank_owner}
                                />
                            </Grid>
                            <Grid item sm={12} xs={12} md={4} lg={4} >
                                <Typography className="fs-14 fw-6 text-dark mb-1">Blood Bank Owner Email</Typography>
                                <TextField
                                    fullWidth
                                    type='email'
                                    placeholder='Owner Email'
                                    // {...formik.getFieldProps('bank_owner_email')}
                                    onChange={(e) => debouncedHandleChange('bank_owner_email', e.target.value)}
                                    onBlur={handleBlur('bank_owner_email')}
                                    error={formik.touched.bank_owner_email && Boolean(formik.errors.bank_owner_email)}
                                    helperText={formik.touched.bank_owner_email && formik.errors.bank_owner_email}
                                />
                            </Grid>

                            <Grid item sm={12} xs={12} md={4} lg={4} >
                                <Typography className="fs-14 fw-6 text-dark mb-1">Blood Bank Owner Phone Number</Typography>
                                <PhoneInput
                                    country={'pk'}
                                    value={formik.values.bank_owner_phone}
                                    onChange={phone => formik.setFieldValue('bank_owner_phone', phone)}
                                />
                                {formik.touched.bank_owner_phone && formik.errors.bank_owner_phone ? (
                                    <Typography className="fs-12 pt-1 text-lightRed" color="error">{formik.errors.bank_owner_phone}</Typography>
                                ) : null}
                            </Grid>

                            <Grid item sm={12} xs={12} md={8} lg={8}></Grid>
                            <Grid item sm={12} xs={12} md={4} lg={4} className='flex_content_end'>
                                <Button className='btn_standard fw-7 fs-20 text_capitalize' variant='contained' type="submit">
                                    {
                                        loading ? 'wait...' : 'Apply'
                                    }
                                </Button>
                            </Grid>
                        </Grid>
                    </form>
                </Box>

                <Box className='accordian_donor'>
                    <Typography className='fs-36 fw-6 text-center'>Frequently asked questions</Typography>
                    <Typography className='fs-20 text-center text mt-3 mb-4'>Everything you need to know about the product and billing.</Typography>
                    <AccordionUsage />
                </Box>
            </Container>
            <Footer />
        </>
    );
};

export default RegisterBank;
