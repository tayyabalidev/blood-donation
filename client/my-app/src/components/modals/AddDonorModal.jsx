import CloseIcon from '@mui/icons-material/Close';
import { TextareaAutosize } from '@mui/base';
import {
    Autocomplete,
    Box,
    Button,
    Container,
    FormControl,
    FormControlLabel,
    Grid,
    MenuItem,
    OutlinedInput,
    Radio,
    RadioGroup,
    Select,
    TextField,
    Typography,
    Modal
} from '@mui/material';
import React, { useState, useEffect } from 'react';
import { useFormik } from 'formik';
import * as Yup from 'yup';
import DatePicker from 'react-datepicker';
import PhoneInput from 'react-phone-input-2';
import 'react-phone-input-2/lib/style.css';
import { CustomDatePicker } from '../../Customization/CustomDatePicker';
import Navbar from '../../layout/guest/Navbar';
import AccordionUsage from '../../components/guest/Accordion';
import Footer from '../../layout/guest/Footer';
import Swal from 'sweetalert2'
import api from '../../Api_interceptor/Api_interceptor';
import toast from 'react-hot-toast';
import { city_find } from '../../Customization/CustomCities'
import { IMG_upload_icon } from '../../helpers/Img_Constant';
import CustomDatePickerHeader from '../../Customization/CustomDatePickerHeader';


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

const bloodTypes = [
    'A+', 'AB+', 'A-', 'AB-', 'B+', 'B-', 'O+', 'O-',
];

const AddDonorModal = (props) => {
    const { openModal, handleClose, setDonors, donors, isBloodBankDetail } = props;
    console.log(isBloodBankDetail)
    const [availablebanks, setAvailablebanks] = useState([])
    const getbanks = async () => {
        await api.get('/blood_banks').then((res) => {
            setAvailablebanks(res.data.data.bloodbanks)
        }).catch((err) => {
            console.log(err.response.data.msg)
        })
    }

    useEffect(() => {
        getbanks();
    }, [])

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
            date_of_birth: null,
            bloodType: '',
            address: '',
            city: '',
            bank: isBloodBankDetail ? isBloodBankDetail._id : isBloodBankDetail === undefined ? '' : '',
            last_donation_date: null,
            profile_url: null
        },
        validationSchema: Yup.object({
            first_name: Yup.string().required('First Name is required'),
            last_name: Yup.string().required('Last Name is required'),
            email: Yup.string().email('Invalid email address').required('Email is required'),
            phone: Yup.string().required('Phone Number is required'),
            date_of_birth: Yup.date().required('Date of Birth is required'),
            bloodType: Yup.string().required('Blood Group is required'),
            address: Yup.string().required('Address is required'),
            city: Yup.string().required('City is required'),
            bank: Yup.string().required('Blood Bank is required'),
            last_donation_date: Yup.date().required('Last Donation Date is required'),
            profile_url: Yup.mixed().required('Imdate_of_birth is required')
        }),
        onSubmit: async (values, { resetForm }) => {
            const formData = new FormData();
            console.log(values)
            for (const key in values) {
                formData.append(key, values[key]);
            }

            await api.post('/apply_donor', formData).then((res) => {
                Swal.fire({
                    title: "Request Submitted",
                    text: res.data.data.msg,
                    icon: "success"
                });
                setDonors([...donors, res.data?.data?.donor])
                handleClose()
                resetForm();
            }).catch((err) => {
                console.log(err.response.data.data.msg)
                toast.error(err.response.data.data.msg);
            });
        }
    });

    const handleFileChange = (event) => {
        const file = event.currentTarget.files[0];
        formik.setFieldValue('profile_url', file);
    };


    return (
        <>
            <Modal
                open={openModal}
                onClose={handleClose}
                aria-labelledby="modal-modal-title"
                aria-describedby="modal-modal-description"
                className='modalWindow'
            >
                <Box className='addBankModal bg_gray'>
                    <Box className=' bg_gray'>
                        <Box className='flex_space_between'>
                            <Typography variant='h4' className='fw-7'>Add Donor</Typography>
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
                                <Grid item sm={12} xs={12} md={6} lg={6} >
                                    <Typography className="fs-14 fw-6 text-dark mb-1">First Name</Typography>
                                    <TextField
                                        fullWidth
                                        type='text'
                                        placeholder='First Name'
                                        {...formik.getFieldProps('first_name')}
                                        error={formik.touched.first_name && Boolean(formik.errors.first_name)}
                                        helperText={formik.touched.first_name && formik.errors.first_name}
                                    />
                                </Grid>
                                <Grid item sm={12} xs={12} md={6} lg={6} >
                                    <Typography className="fs-14 fw-6 text-dark mb-1">Last Name</Typography>
                                    <TextField
                                        fullWidth
                                        type='text'
                                        placeholder='Last Name'
                                        {...formik.getFieldProps('last_name')}
                                        error={formik.touched.last_name && Boolean(formik.errors.last_name)}
                                        helperText={formik.touched.last_name && formik.errors.last_name}
                                    />
                                </Grid>
                                <Grid item sm={12} xs={12} md={6} lg={6} >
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
                                <Grid item sm={12} xs={12} md={6} lg={6} >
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
                                <Grid item sm={12} xs={12} md={6} lg={6} >
                                    <Typography className="fs-14 fw-6 text-dark mb-1">Date of Birth</Typography>
                                    <DatePicker
                                        maxDate={new Date()}
                                        selected={formik.values.date_of_birth}
                                        onChange={date => formik.setFieldValue('date_of_birth', date)}
                                        customInput={<CustomDatePicker />}
                                        dateFormat='MMM d,YYYY'
                                        className='c-pointer w-100'
                                        renderCustomHeader={(props) => (
                                            <CustomDatePickerHeader {...props} />
                                        )}
                                    />
                                    {formik.touched.date_of_birth && formik.errors.date_of_birth ? (
                                        <Typography className="fs-12 pt-1 text-lightRed" color="error">{formik.errors.date_of_birth}</Typography>
                                    ) : null}
                                    <Typography className="fs-14 fw-6 mt-3 text-dark mb-1">Blood Group</Typography>
                                    <FormControl fullWidth >
                                        <Select
                                            className='bg_white'
                                            fullWidth
                                            MenuProps={{
                                                disableScrollLock: true,
                                                ...MenuProps
                                            }}
                                            displayEmpty
                                            input={<OutlinedInput />}
                                            {...formik.getFieldProps('bloodType')}
                                            error={formik.touched.bloodType && Boolean(formik.errors.bloodType)}
                                        >
                                            <MenuItem disabled value="">
                                                <span>Blood Group</span>
                                            </MenuItem>
                                            {bloodTypes.map((name) => (
                                                <MenuItem
                                                    key={name}
                                                    value={name}
                                                >
                                                    {name}
                                                </MenuItem>
                                            ))}
                                        </Select>
                                    </FormControl>
                                    {formik.touched.bloodType && formik.errors.bloodType ? (
                                        <Typography className="fs-12 pt-1 text-lightRed" color="error">{formik.errors.bloodType}</Typography>
                                    ) : null}
                                </Grid>
                                <Grid item sm={12} xs={12} md={6} lg={6} >
                                    <Typography className="fs-14 fw-6 text-dark mb-1">Address</Typography>
                                    <TextareaAutosize
                                        className='bg_white textarea'
                                        placeholder='Address'
                                        minRows={7}
                                        maxRows={7}
                                        {...formik.getFieldProps('address')}
                                        style={{
                                            ...(isFocused ? focusStyle : {}),
                                        }}
                                        onFocus={() => setIsFocused(true)}
                                        onBlur={() => setIsFocused(false)}
                                    />
                                    {formik.touched.address && formik.errors.address ? (
                                        <Typography className="fs-12 pt-1 text-lightRed" color="error">{formik.errors.address}</Typography>
                                    ) : null}
                                </Grid>
                                <Grid item sm={12} xs={12} md={6} lg={6}>
                                    <Typography className="fs-14 fw-6 text-dark mb-1">City</Typography>
                                    <Autocomplete
                                        disablePortal
                                        id="combo-box-demo"
                                        options={city_find.map((option) => option)}
                                        renderInput={(params) => <TextField {...params} placeholder='Search City' />}
                                        value={formik.values.city}
                                        onChange={(event, newValue) => {
                                            formik.setFieldValue('city', newValue);
                                        }}
                                    />
                                    {formik.touched.city && formik.errors.city ? (
                                        <Typography className="fs-12 pt-1 text-lightRed" color="error">{formik.errors.city}</Typography>
                                    ) : null}
                                </Grid>
                                <Grid item sm={12} xs={12} md={6} lg={6}>
                                    <Typography className="fs-14 fw-6 text-dark mb-1">Select Blood Bank</Typography>
                                    <FormControl fullWidth >
                                        <Select
                                            className='bg_white'
                                            fullWidth
                                            MenuProps={{
                                                disableScrollLock: true,
                                                ...MenuProps
                                            }}
                                            displayEmpty
                                            input={<OutlinedInput />}
                                            disabled={isBloodBankDetail !== undefined ? true : false}
                                            {...formik.getFieldProps('bank')}
                                            error={formik.touched.bank && Boolean(formik.errors.bank)}
                                        >
                                            <MenuItem disabled value="">
                                                <span>Blood Bank</span>
                                            </MenuItem>
                                            {availablebanks.map((obj) => (
                                                <MenuItem
                                                    key={obj?._id}
                                                    value={obj?._id}
                                                >
                                                    {obj?.name}
                                                </MenuItem>
                                            ))}
                                        </Select>
                                    </FormControl>
                                    {formik.touched.bank && formik.errors.bank ? (
                                        <Typography className="fs-12 pt-1 text-lightRed" color="error">{formik.errors.bank}</Typography>
                                    ) : null}
                                </Grid>
                                <Grid item sm={12} xs={12} md={6} lg={6}>
                                    <Typography className="fs-14 fw-6 text-dark mb-1">Last Donation Date</Typography>
                                    <DatePicker
                                        maxDate={new Date()}
                                        selected={formik.values.last_donation_date}
                                        onChange={date => formik.setFieldValue('last_donation_date', date)}
                                        customInput={<CustomDatePicker />}
                                        dateFormat='MMM d,YYYY'
                                        className='c-pointer w-100'
                                        renderCustomHeader={(props) => (
                                            <CustomDatePickerHeader {...props} />
                                        )}
                                    />
                                    {formik.touched.last_donation_date && formik.errors.last_donation_date ? (
                                        <Typography className="fs-12 pt-1 text-lightRed" color="error">{formik.errors.last_donation_date}</Typography>
                                    ) : null}
                                </Grid>
                                {/* <Grid item sm={12} xs={12} md={4} lg={4} >
                                    <Typography className="fs-14 fw-6 text-dark mb-1">Image <span className='fs-12 fw-6 text-gray'>(jpg, jpeg, png)</span></Typography>
                                    <TextField
                                        fullWidth
                                        type='file'
                                        onChange={handleFileChange}
                                    />
                                    {formik.touched.profile_url && formik.errors.profile_url ? (
                                        <Typography className="fs-12 pt-1 text-lightRed" color="error">{formik.errors.profile_url}</Typography>
                                    ) : null}
                                </Grid> */}
                                <Grid item sm={12} xs={12} md={6} lg={6} className='flex_content_end'>
                                    <Button className='btn_standard fw-7 fs-20 text_capitalize' variant='contained' type='submit'>Submit</Button>
                                </Grid>
                            </Grid>
                        </form>
                    </Box>
                </Box>
            </Modal>
        </>
    )
}

export default AddDonorModal
