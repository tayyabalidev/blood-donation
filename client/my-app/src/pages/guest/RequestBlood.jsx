import { TextareaAutosize } from '@mui/base';
import CloseIcon from '@mui/icons-material/Close';
import {
    Box,
    Button,
    CircularProgress,
    Container,
    FormControl,
    Grid,
    MenuItem,
    OutlinedInput,
    Select,
    TextField,
    Typography
} from '@mui/material';
import { useFormik } from 'formik';
import { debounce } from 'lodash';
import React, { useCallback, useState } from 'react';
import DatePicker from 'react-datepicker';
import PhoneInput from 'react-phone-input-2';
import Swal from 'sweetalert2';
import * as Yup from 'yup';
import api from '../../Api_interceptor/Api_interceptor';
import { CustomDatePicker } from '../../Customization/CustomDatePicker';
import CustomDatePickerHeader from '../../Customization/CustomDatePickerHeader';
import { IMG_upload_icon } from '../../helpers/Img_Constant';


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

const bloods = ['A+', "A-", "B+", "B-", "AB+", "AB-", "O+", "O-"];

const RequestBlood = ({ handleClose, obj, bloodType }) => {
    const [loading, setLoading] = useState(false)
    const [isFocused, setIsFocused] = useState(false);
    const focusStyle = {
        borderColor: '#3B295D',
        outline: 'none',
    };

    const formik = useFormik({
        initialValues: {
            first_name: '',
            last_name: '',
            email: '',
            phone: '',
            profile_url: null,
            date_of_birth: null,
            address: obj?.address || '',
            reason: '',
            disease: '',
            bloodType: bloodType || '',
            bank: obj?._id || '',
        },
        validationSchema: Yup.object({
            first_name: Yup.string().required('First Name is required'),
            last_name: Yup.string().required('Last Name is required'),
            email: Yup.string().email('Invalid email address').required('Email is required'),
            phone: Yup.string().required('Phone Number is required'),
            profile_url: Yup.mixed().required('Profile URL is required'),
            date_of_birth: Yup.date().required('date_of_birth is required'),
            reason: Yup.string().required('Reason is required'),
            disease: Yup.string().required('Disease is required'),
            bloodType: Yup.string().required('Blood Group is required'),
        }),
        onSubmit: async (values, { resetForm }) => {
            setLoading(true)
            const formData = new FormData();
            for (const key in values) {
                formData.append(key, values[key]);
            }

            await api.post('/apply_patient', formData).then((res) => {
                resetForm();
                handleClose();
                setLoading(false)
                Swal.fire({
                    title: "Request Submitted",
                    text: res.data.data.msg,
                    icon: "success"
                });

            }).catch((err) => {
                toast.error(err.response.data.data.msg);
                setLoading(false)
            });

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
        <Container>
            <Box>
                <Box className='donor_form bg_gray req_blood'>
                    <Box className='flex_space_between'>
                        <Typography variant='h4' className='fw-7'>Request For Blood</Typography>
                        <Typography className='c-pointer' onClick={handleClose}>
                            <CloseIcon />
                        </Typography>
                    </Box>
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
                            <Grid item sm={12} xs={12} md={6} lg={6}>
                                <Typography className="fs-14 fw-6 text-dark mb-1">First Name</Typography>
                                <TextField
                                    fullWidth
                                    type='text'
                                    placeholder='First Name'
                                    // {...formik.getFieldProps('first_name')}
                                    onChange={(e) => debouncedHandleChange('first_name', e.target.value)}
                                    onBlur={handleBlur('first_name')}
                                    error={formik.touched.first_name && Boolean(formik.errors.first_name)}
                                    helperText={formik.touched.first_name && formik.errors.first_name}
                                />
                            </Grid>
                            <Grid item sm={12} xs={12} md={6} lg={6}>
                                <Typography className="fs-14 fw-6 text-dark mb-1">Last Name</Typography>
                                <TextField
                                    fullWidth
                                    type='text'
                                    placeholder='Last Name'
                                    // {...formik.getFieldProps('last_name')}
                                    onChange={(e) => debouncedHandleChange('last_name', e.target.value)}
                                    onBlur={handleBlur('last_name')}
                                    error={formik.touched.last_name && Boolean(formik.errors.last_name)}
                                    helperText={formik.touched.last_name && formik.errors.last_name}
                                />
                            </Grid>
                            <Grid item sm={12} xs={12} md={6} lg={6}>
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
                            <Grid item sm={12} xs={12} md={6} lg={6}>
                                <Typography className="fs-14 fw-6 text-dark mb-1">Phone</Typography>
                                <PhoneInput
                                    country={'pk'}
                                    value={formik.values.phone}
                                    onChange={phone => formik.setFieldValue('phone', phone)}
                                />
                                {formik.touched.phone && formik.errors.phone ? (
                                    <Typography className="fs-12 pt-1 text-lightRed" color="error">{formik.errors.phone}</Typography>
                                ) : null}
                            </Grid>

                            <Grid item sm={12} xs={12} md={6} lg={6}>
                                <Typography className="fs-14 fw-6 text-dark mb-1">Date of Birth</Typography>
                                <DatePicker
                                    selected={formik.values.date_of_birth}
                                    onChange={date => formik.setFieldValue('date_of_birth', date)}
                                    customInput={<CustomDatePicker />}
                                    maxDate={new Date()}
                                    dateFormat='MMM DD, YYYY'
                                    className='c-pointer w-100'
                                    renderCustomHeader={(props) => (
                                        <CustomDatePickerHeader {...props} />
                                    )}
                                />
                                {formik.touched.date_of_birth && formik.errors.date_of_birth ? (
                                    <Typography className="fs-12 pt-1 text-lightRed" color="error">{formik.errors.date_of_birth}</Typography>
                                ) : null}
                            </Grid>
                            <Grid item sm={12} xs={12} md={6} lg={6}>
                                <Typography className="fs-14 fw-6 text-dark mb-1">address</Typography>
                                <TextField
                                    fullWidth
                                    type='text'
                                    value={formik.values.address}
                                    disabled={true}
                                    placeholder='address'
                                />
                            </Grid>
                            <Grid item sm={12} xs={12} md={6} lg={6}>
                                <Typography className="fs-14 fw-6 text-dark mb-1">Reason</Typography>
                                <TextareaAutosize
                                    className='bg_white textarea'
                                    placeholder='Reason'
                                    // {...formik.getFieldProps('reason')}
                                    onChange={(e) => debouncedHandleChange('reason', e.target.value)}
                                    style={{
                                        ...(isFocused ? focusStyle : {}),
                                    }}
                                    onFocus={() => setIsFocused(true)}
                                    onBlur={() => setIsFocused(false)}
                                    minRows={7}
                                    maxRows={7}
                                />
                                {formik.touched.reason && formik.errors.reason ? (
                                    <Typography className="fs-12 pt-1 text-lightRed" color="error">{formik.errors.reason}</Typography>
                                ) : null}
                            </Grid>
                            <Grid item sm={12} xs={12} md={6} lg={6}>
                                <Typography className="fs-14 fw-6 text-dark mb-1">Disease</Typography>
                                <TextField
                                    fullWidth
                                    type='text'
                                    placeholder='Disease'
                                    // {...formik.getFieldProps('disease')}
                                    onChange={(e) => debouncedHandleChange('disease', e.target.value)}
                                    onBlur={handleBlur('disease')}
                                    error={formik.touched.disease && Boolean(formik.errors.disease)}
                                    helperText={formik.touched.disease && formik.errors.disease}
                                />
                                <Typography className="fs-14 fw-6 mt-3 text-dark mb-1">Blood Group</Typography>
                                <FormControl fullWidth>
                                    <Select
                                        className='bg_white'
                                        fullWidth
                                        MenuProps={{
                                            disableScrollLock: true,
                                            ...MenuProps
                                        }}
                                        displayEmpty
                                        input={<OutlinedInput />}
                                        inputProps={{ 'aria-label': 'Without label' }}
                                        value={formik.values.bloodType}
                                        onChange={(e) => formik.setFieldValue('bloodType', e.target.value)}
                                    >
                                        <MenuItem disabled value="">
                                            <>Select Blood Group</>
                                        </MenuItem>
                                        {bloods.map((name) => (
                                            <MenuItem
                                                key={name}
                                                value={name}
                                            >
                                                {name}
                                            </MenuItem>
                                        ))}
                                    </Select>
                                    {formik.touched.bloodType && formik.errors.bloodType ? (
                                        <Typography className="fs-12 pt-1 text-lightRed" color="error">{formik.errors.bloodType}</Typography>
                                    ) : null}
                                </FormControl>
                            </Grid>
                            <Grid item sm={12} xs={12} md={6} lg={6}>
                                <Typography className="fs-14 fw-6 text-dark mb-1">Blood Bank</Typography>
                                <TextField
                                    fullWidth
                                    type='text'
                                    value={obj?.name}
                                    disabled={true}
                                    placeholder='Blood Bank'
                                />
                            </Grid>
                            <Grid item sm={12} xs={12} md={6} lg={6} className='flex_content_end'>
                                <Button type='submit' className='btn_standard fw-7 fs-20 text_capitalize' variant='contained'>{
                                    loading ? <><CircularProgress /></> : 'Request'
                                }</Button>
                            </Grid>
                        </Grid>
                    </form>
                </Box>
            </Box>
        </Container>
    )
}

export default RequestBlood;
