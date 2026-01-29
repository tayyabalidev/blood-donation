import TabContext from '@mui/lab/TabContext';
import TabList from '@mui/lab/TabList';
import TabPanel from '@mui/lab/TabPanel';
import {
    Autocomplete,
    Box,
    Button,
    Divider,
    FormControl,
    Grid,
    MenuItem,
    Modal,
    OutlinedInput,
    Popover,
    Select,
    TableCell,
    TableRow,
    TextareaAutosize,
    TextField,
    Typography
} from '@mui/material';
import Tab from '@mui/material/Tab';
import React, { useEffect, useState } from 'react';
import PatientHistoryTable from '../../components/bloodbank/patient/PatientHistoryTable';
import PatientPersonalDetail from '../../components/bloodbank/patient/PatientPersonalDetail';
import { IMG_delete, IMG_icon_appoinment, IMG_under, IMG_user } from '../../helpers/Img_Constant';
import { useNavigate, useParams } from 'react-router-dom';
import api from '../../Api_interceptor/Api_interceptor';
import moment from 'moment'
import Swal from 'sweetalert2';
import toast from 'react-hot-toast';
import DatePicker from 'react-datepicker';
import { CustomDatePicker } from '../../Customization/CustomDatePicker';
import times from '../../Customization/CustomTime';
import CloseIcon from '@mui/icons-material/Close';

const BloodBankPatientDetail = () => {
    const navigate = useNavigate()
    const [value, setValue] = useState('1');
    const { patient_id } = useParams()

    const [patientDetail, setPatientDetail] = useState()
    const [patientStatus, setPatientStatus] = useState()
    const [loading, setLoading] = useState(false)
    const [anchorEl, setAnchorEl] = useState(null);
    const [isFocused, setIsFocused] = useState(false);
    const focusStyle = {
        borderColor: '#3B295D',
        outline: 'none',
    };



    const getPatient = async () => {
        setLoading(true)
        await api.get(`bloodbank/patient/${patient_id}`).then((res) => {
            setPatientDetail(res.data.data.patient)
            setPatientStatus(res.data.data?.patient?.status)
            setLoading(false)
        }).catch((err) => {
            toast.error(err.response.data.data, msg)
            setLoading(false)
        })
    }

    useEffect(() => {
        getPatient()
    }, [])


    const handleChange = (event, newValue) => {
        setValue(newValue);
    };

    const handleClick = (event) => {
        setAnchorEl(event.currentTarget);
    };

    const handleClose = () => {
        setAnchorEl(null);
    };

    const open = Boolean(anchorEl);
    const id = open ? 'simple-popover' : undefined;

    const deletePatient = async () => {
        Swal.fire({
            title: "Are you sure?",
            text: "You won't be able to revert this!",
            icon: "warning",
            showCancelButton: true,
            confirmButtonColor: "#3085d6",
            cancelButtonColor: "#d33",
            confirmButtonText: "Yes, delete it!"
        }).then(async (result) => {
            if (result.isConfirmed) {
                await api.delete(`/bloodbank/patient/${patient_id}`).then((res) => {

                    navigate('/blood-bank/patients')
                    Swal.fire({
                        title: "Deleted!",
                        text: "Patient has been deleted.",
                        icon: "success"
                    });


                }).catch((err) => {
                    toast.error(err.response.data.data.msg)
                })
            }
        });

    }

    const [openSchedule, setOpenSchedule] = useState(false);
    const openScheduleHandle = () => setOpenSchedule(true);
    const closeScheduleHandle = () => setOpenSchedule(false);
    const [appoinmentPayload, setAppoinmentPayload] = useState({
        appoinment_date: null,
        appoinment_time: '',
    })
    const makeSchedule = async () => {
        if (!appoinmentPayload.appoinment_date || !appoinmentPayload.appoinment_time) {
            return (
                toast.error('Date and Time is required')
            )
        }
        const payload = {
            patient_id,
            schedule_date: appoinmentPayload?.appoinment_date,
            schedule_time: appoinmentPayload?.appoinment_time
        }
        await api.post('/bloodbank/patient/send_schedule', payload).then((res) => {
            setPatientStatus(res.data?.data?.patient?.status)
            toast.success(res.data?.data?.msg)
            closeScheduleHandle()
        }).catch((err) => {
            toast.error(err.response.data.data.msg)
        })
    }


    const [openReject, setOpenReject] = useState(false);
    const [rejectReason, setRejectReason] = useState('')
    const openRejectHandle = () => setOpenReject(true);
    const closeRejectHandle = () => setOpenReject(false);

    const rejectPatientRequest = async () => {

        const payload = {
            "patient_id": patient_id,
            "email": patientDetail?.email,
            "reason": rejectReason
        }
        await api.post(`/bloodbank/reject-patient`, payload).then((res) => {
            setPatientStatus('rejected')
            setRejectReason('')
            closeRejectHandle()
            Swal.fire({
                title: "Patient's Request has been rejected",
                text: res.data.data.msg,
                icon: "success"
            });
        }).catch((err) => {
            toast.error(err.response.data.data.msg)
        })
    }


    const [openDelivered, setOpenDelivered] = useState(false);
    const openDeliveredHandle = () => setOpenDelivered(true);
    const closeDeliveredHandle = () => setOpenDelivered(false);

    const [selectedBlood, setSelectedBlood] = useState('');
    const [availableBloods, setAvailableBloods] = useState([]);

    const fetchBloods = async () => {
        try {
            const response = await api.get(`/bloodbank/bloods?status=available`);

            const filteredBloods = response.data?.data?.bloods.filter(blood => blood.donor !== null); // Filter out records with null donors
            setAvailableBloods(filteredBloods);
        } catch (error) {
            console.error('Error fetching blood data:', error);
        }
    };
    useEffect(() => {
        fetchBloods();
    }, []);


    const bloodDelivered = async () => {
        const payload = {
            patient_id,
            blood_id: selectedBlood,
        }
        await api.put(`/bloodbank/patient/complete_process`, payload).then((res) => {
            setPatientStatus(res.data?.data?.patient?.status)
            toast.success(res.data?.data?.msg)
            closeDeliveredHandle()
        }).catch((err) => {
            toast.error(err.response.data.data.msg)
        })

    }

    return (
        <>
            <Box>
                <Box className='standard_user_detail'>
                    <Box className='user_info flex_space_between mb-2'>
                        <Box className='dflex details'>
                            <img src={patientDetail?.profile_url} alt="" width='180px' height='180px' />
                            <Box>
                                <Typography className='fs-14 text-gray fw-5'>Applied Date:
                                    <span className='text-black fw-6'>{patientDetail?.createdAt ? moment(patientDetail?.createdAt).format('MMM DD, YYYY') : '-- --'}</span>
                                </Typography>
                                <Typography className='fs-36 fw-7 text-black'>{
                                    patientDetail?.name ? patientDetail?.name : patientDetail?.first_name || patientDetail?.last_name ? <>{patientDetail?.first_name} {patientDetail?.last_name}</> : '-- --'
                                }</Typography>
                                <Box className='dflex' sx={{ alignItems: 'center', gap: '5px', marginTop: '-10px' }}>
                                    <Typography className='fs-14 text-gray fw-5'>Blood Group: </Typography>
                                    <Typography className='text-lightRed fw-7 fs-48'>{
                                        patientDetail?.bloodType ? patientDetail?.bloodType : '-- --'
                                    }</Typography>
                                </Box>

                            </Box>
                        </Box>
                        <Box className='actions'>
                            <Box className='dflex buttons'>
                                <Button
                                    sx={{ minWidth: '170px' }}
                                    aria-describedby={id} onClick={handleClick}
                                    className={`btn_standard text_capitalize fs-12  fw-6 ${patientStatus}`}>
                                    <span className='me-1'>{
                                        patientStatus === 'requested' ? 'Requested'
                                            : patientStatus === 'pending' ? 'Schedule Sent'
                                                : patientStatus === 'approved' ? 'Blood Delivered'
                                                    : patientStatus === 'rejected' ? 'Request Canelled' : ''
                                    }</span>
                                    <img src={IMG_under} alt="" />
                                </Button>
                                <Popover
                                    id={id}
                                    open={open}
                                    anchorEl={anchorEl}
                                    disableScrollLock={true}
                                    onClose={handleClose}
                                    anchorOrigin={{
                                        vertical: 'bottom',
                                        horizontal: 'left',
                                    }}
                                > {
                                        patientStatus === 'requested' && (
                                            <>
                                                <Box className='p-1 pt-2'>
                                                    <Button
                                                        onClick={openScheduleHandle}
                                                        // disabled={bankStatus === 'approved' ? true : false}

                                                        className={`standard_pop pending_pop text_capitalize fs-14 fw-6`}>
                                                        Make Schedule?
                                                    </Button>
                                                </Box>
                                                <Box className=' p-1 pt-0 pb-2'>
                                                    <Button
                                                        // disabled={bankStatus === 'rejected' ? true : false}
                                                        onClick={openRejectHandle}
                                                        className=' standard_pop reject_pop text_capitalize fs-14 fw-6'>
                                                        Reject Request?
                                                    </Button>
                                                </Box>
                                            </>
                                        )
                                    }
                                    {
                                        patientStatus === 'pending' && (
                                            <>
                                                <Box className='p-1 pt-2'>
                                                    <Button

                                                        onClick={openDeliveredHandle}
                                                        // disabled={bankStatus === 'approved' ? true : false}
                                                        className={`standard_pop approve_pop text_capitalize fs-14 fw-6`}>
                                                        Blood Delivered?
                                                    </Button>
                                                </Box>
                                                <Box className=' p-1 pt-0 pb-2'>
                                                    <Button
                                                        // disabled={bankStatus === 'rejected' ? true : false}
                                                        onClick={openRejectHandle}
                                                        className=' standard_pop reject_pop text_capitalize fs-14 fw-6'>
                                                        Reject Request?
                                                    </Button>
                                                </Box>
                                            </>
                                        )
                                    }

                                    {
                                        patientStatus === 'rejected' && (
                                            <>
                                                <Box className='p-1 pt-2'>
                                                    <Button
                                                        onClick={openScheduleHandle}
                                                        // disabled={bankStatus === 'approved' ? true : false}
                                                        className={`standard_pop pending_pop text_capitalize fs-14 fw-6`}>
                                                        Make Schedule?
                                                    </Button>
                                                </Box>
                                            </>
                                        )
                                    }
                                </Popover>
                                <Button
                                    onClick={deletePatient}
                                    className='btn_outlined text_capitalize fs-12 fw-6'>
                                    <img src={IMG_delete} alt="" />
                                    <span >Delete</span>
                                </Button>
                            </Box>
                            {
                                patientStatus === 'requested' && (
                                    <Button
                                        onClick={openScheduleHandle}
                                        className='btn_standard mt-2 text_capitalize appoinment fw-6'>
                                        <div className='me-1 text'>Make Schedule</div>
                                        <img src={IMG_icon_appoinment} alt="" />
                                    </Button>
                                )
                            }
                            {
                                patientStatus === 'rejected' && (
                                    <Button
                                        onClick={openScheduleHandle}
                                        className='btn_standard mt-2 text_capitalize appoinment fw-6'>
                                        <div className='me-1 text'>Make Schedule</div>
                                        <img src={IMG_icon_appoinment} alt="" />
                                    </Button>
                                )
                            }


                        </Box>


                    </Box>
                    <Divider className='mb-2' />

                    {/* <Box sx={{ width: '100%', typography: 'body1' }}> */}
                    <TabContext value={value}>
                        <Box sx={{ borderBottom: 1, borderColor: 'divider' }}>
                            <TabList onChange={handleChange} aria-label="lab API tabs example">
                                <Tab className='text_capitalize text-gray fs-14 fw-6 ms-0' label="Personal Information" value="1" />
                                <Tab className='text_capitalize text-gray fs-14 fw-6' label="Blood History" value="2" />

                            </TabList>
                        </Box>
                    </TabContext>

                    {/* </Box> */}

                </Box>
                <Box className='mt-3'>
                    <TabContext value={value}>

                        <TabPanel value="1" sx={{ p: 0 }}>
                            <PatientPersonalDetail patientDetail={patientDetail} />
                        </TabPanel>

                        <TabPanel value="2" sx={{ p: 0 }}>
                            <PatientHistoryTable patientDetail={patientDetail} />
                        </TabPanel>
                    </TabContext>
                </Box>
            </Box>

            {/* Schedule Modal */}
            <Modal
                open={openSchedule}
                onClose={closeScheduleHandle}
                aria-labelledby="modal-modal-title"
                aria-describedby="modal-modal-description"
                className='modalWindow'
            >
                <Box className='bg_gray appoinmentModal' sx={{ width: '40%' }}>
                    <Box className='flex_space_between'>
                        <Typography variant='h5' className='fw-7'>Make Schedule</Typography>
                        <Typography className='c-pointer' onClick={closeScheduleHandle}>
                            <CloseIcon />
                        </Typography>
                    </Box>
                    <Grid container columnSpacing={1} rowSpacing={1} className='mt-1'>
                        <Grid item sm={12} xs={12} md={12} lg={12}>
                            <TableRow className='table-row' >
                                <TableCell
                                    className='table-cell text-capitalize'
                                    align='left'
                                    sx={{ border: 'none !important', padding: '5px 5px 5px 0px' }}
                                    width='30%'
                                >
                                    <Typography className='fs-14 fw-5 text-gray '>Patient Name</Typography>
                                </TableCell>
                                <TableCell className='table-cell text-capitalize' align='left' sx={{ border: 'none !important' }} >
                                    <Typography className='fs-16 fw-5 text-black'>{patientDetail?.name ? patientDetail?.name : patientDetail?.first_name ? `${patientDetail?.first_name} ${patientDetail?.last_name}` : '-- --'}</Typography>
                                </TableCell>
                            </TableRow>

                            <TableRow className='table-row' >
                                <TableCell
                                    className='table-cell text-capitalize'
                                    align='left'
                                    sx={{ border: 'none !important', padding: '5px 5px 5px 0px' }}
                                    width='30%'
                                >
                                    <Typography className='fs-14 fw-5 text-gray '>Blood Bank Name</Typography>
                                </TableCell>
                                <TableCell className='table-cell text-capitalize' align='left' sx={{ border: 'none !important' }} >
                                    <Typography className='fs-16 fw-5 text-black'>{patientDetail?.bank?.name ? patientDetail?.bank?.name : '-- --'}</Typography>
                                </TableCell>
                            </TableRow>

                            <TableRow className='table-row' >
                                <TableCell
                                    className='table-cell text-capitalize'
                                    align='left'
                                    sx={{ border: 'none !important', padding: '5px 5px 5px 0px' }}
                                    width='30%'
                                >
                                    <Typography className='fs-14 fw-5 text-gray '>Blood </Typography>
                                </TableCell>
                                <TableCell className='table-cell text-capitalize' align='left' sx={{ border: 'none !important' }} >
                                    <Typography className='fs-16 fw-5 text-black'>{patientDetail?.bloodType ? patientDetail?.bloodType : '-- --'}</Typography>
                                </TableCell>
                            </TableRow>

                            <TableRow className='table-row' >
                                <TableCell
                                    className='table-cell text-capitalize'
                                    align='left'
                                    sx={{ border: 'none !important', padding: '5px 5px 5px 0px' }}
                                    width='30%'
                                >
                                    <Typography className='fs-14 fw-5 text-gray '>Location </Typography>
                                </TableCell>
                                <TableCell className='table-cell text-capitalize' align='left' sx={{ border: 'none !important' }} >
                                    <Typography className='fs-16 fw-5 text-black'>{patientDetail?.address ? patientDetail?.address : '-- --'}</Typography>
                                </TableCell>
                            </TableRow>
                        </Grid>
                        <Grid item sm={12} xs={12} md={12} lg={12}>
                            <Typography className="fs-14 fw-6 text-dark mb-1">Date</Typography>
                            <DatePicker
                                selected={appoinmentPayload?.appoinment_date}
                                onChange={date => setAppoinmentPayload((prev) => ({
                                    ...prev,
                                    appoinment_date: date
                                }))}
                                customInput={<CustomDatePicker />}
                                minDate={new Date()}
                                dateFormat='MMM dd, YYYY'
                                className='c-pointer w-100'
                            />
                        </Grid>

                        <Grid item sm={12} xs={12} md={12} lg={12}>
                            <Typography className="fs-14 fw-6 text-dark mb-1">Time</Typography>
                            <FormControl fullWidth>
                                <Select
                                    className='bg_white'
                                    value={appoinmentPayload?.appoinment_time}
                                    onChange={(e) => setAppoinmentPayload((prev) => ({
                                        ...prev,
                                        appoinment_time: e.target.value
                                    }))}
                                    input={<OutlinedInput />}
                                    displayEmpty
                                >
                                    <MenuItem value='' disabled>Select Time</MenuItem>
                                    {times.map((item) => (
                                        <MenuItem key={item} value={item}>{item}</MenuItem>
                                    ))}
                                </Select>
                            </FormControl>
                        </Grid>



                    </Grid>
                    <Box className='flex_space_between mt-2'>
                        <Button
                            onClick={closeScheduleHandle}
                            className='btn_outlined fw-6 text_capitalize' sx={{ width: '120px' }}>
                            Cancel
                        </Button>
                        <Button
                            onClick={makeSchedule}
                            className='btn_standard fw-6 text_capitalize' sx={{ width: '120px' }}>
                            Send
                        </Button>

                    </Box>
                </Box>
            </Modal>


            {/* Reject Request Modal */}
            {/* Rejectc Modal */}

            <Modal
                open={openReject}
                onClose={closeRejectHandle}
                aria-labelledby="modal-modal-title"
                aria-describedby="modal-modal-description"
                className='modalWindow'
            >
                <Box className='bg_gray appoinmentModal'>
                    <Box className='flex_space_between'>
                        <Typography variant='h4' className='fw-7'>Why Reject?</Typography>
                        <Typography className='c-pointer' onClick={closeRejectHandle}>
                            <CloseIcon />
                        </Typography>
                    </Box>
                    <Grid container columnSpacing={1} rowSpacing={1} className='mt-1'>
                        <Grid item sm={12} xs={12} md={6} lg={6}>
                            <Typography className="fs-14 fw-6 text-dark mb-1">Patient Name</Typography>
                            <TextField
                                fullWidth
                                type='text'
                                placeholder='Name'
                                disabled={true}
                                value={patientDetail?.name ? patientDetail?.name : patientDetail?.first_name ? `${patientDetail?.first_name} ${patientDetail?.last_name}` : ''}
                            />
                        </Grid>
                        <Grid item sm={12} xs={12} md={6} lg={6}>
                            <Typography className="fs-14 fw-6 text-dark mb-1">Donor Email</Typography>
                            <TextField
                                fullWidth
                                type='text'
                                placeholder='email'
                                disabled={true}
                                value={patientDetail?.email}
                            />
                        </Grid>
                        <Grid item sm={12} xs={12} md={12} lg={12}>
                            <Typography className="fs-14 fw-6 text-dark mb-1">Reason</Typography>
                            <TextareaAutosize
                                className='bg_white textarea'
                                placeholder='Reason'
                                value={rejectReason}
                                onChange={(e) => setRejectReason(e.target.value)}
                                style={{
                                    ...(isFocused ? focusStyle : {}),
                                }}
                                onFocus={() => setIsFocused(true)}
                                onBlur={() => setIsFocused(false)}
                                minRows={7}
                                maxRows={7}
                            />
                        </Grid>

                    </Grid>
                    <Box className='flex_space_between mt-2'>
                        <Button
                            onClick={closeRejectHandle}
                            className='btn_outlined fw-6 text_capitalize' sx={{ width: '120px' }}>
                            Cancel
                        </Button>
                        <Button
                            onClick={rejectPatientRequest}
                            className='btn_standard fw-6 text_capitalize' sx={{ width: '120px' }}>
                            Send
                        </Button>

                    </Box>
                </Box>
            </Modal>

            {/* Blood Delivered Modal */}
            <Modal
                open={openDelivered}
                onClose={closeDeliveredHandle}
                aria-labelledby="modal-modal-title"
                aria-describedby="modal-modal-description"
                className='modalWindow'
            >
                <Box className='bg_gray appoinmentModal'>
                    <Box className='flex_space_between'>
                        <Typography variant='h4' className='fw-7'>Choose Blood</Typography>
                        <Typography className='c-pointer' onClick={closeDeliveredHandle}>
                            <CloseIcon />
                        </Typography>
                    </Box>
                    <Grid container columnSpacing={1} rowSpacing={1} className='mt-1'>
                        <Grid item sm={12} xs={12} md={6} lg={6}>
                            <Typography className="fs-14 fw-6 text-dark mb-1">Patient Name</Typography>
                            <TextField
                                fullWidth
                                type='text'
                                placeholder='Name'
                                disabled={true}
                                value={patientDetail?.name ? patientDetail?.name : patientDetail?.first_name ? `${patientDetail?.first_name} ${patientDetail?.last_name}` : ''}
                            />
                        </Grid>
                        <Grid item sm={12} xs={12} md={6} lg={6}>
                            <Typography className="fs-14 fw-6 text-dark mb-1">Patient Email</Typography>
                            <TextField
                                fullWidth
                                type='text'
                                placeholder='email'
                                disabled={true}
                                value={patientDetail?.email}
                            />
                        </Grid>
                        <Grid item sm={12} xs={12} md={12} lg={12}>
                            <Typography className="fs-14 fw-6 text-dark mb-1">Choose Blood</Typography>
                            <FormControl fullWidth>
                                <Select
                                    className='bg_white'
                                    value={selectedBlood}
                                    onChange={(e) => setSelectedBlood(e.target.value)}
                                    input={<OutlinedInput />}
                                    displayEmpty
                                >
                                    <MenuItem value='' disabled>Select Blood</MenuItem>
                                    {availableBloods.map((item) => (
                                        <MenuItem key={item._id} value={item._id}>
                                            <>
                                                <b className='me-1'>{item.bloodType}</b> |
                                                <span className='me-1 ms-1'>{item.donor.name}</span>,
                                                {item.donor.email}
                                            </>
                                        </MenuItem>
                                    ))}
                                </Select>
                            </FormControl>
                        </Grid>

                    </Grid>
                    <Box className='flex_space_between mt-2'>
                        <Button
                            onClick={closeDeliveredHandle}
                            className='btn_outlined fw-6 text_capitalize' sx={{ width: '120px' }}>
                            Cancel
                        </Button>
                        <Button
                            onClick={bloodDelivered}
                            className='btn_standard fw-6 text_capitalize' sx={{ width: '120px' }}>
                            Send
                        </Button>

                    </Box>
                </Box>
            </Modal>
        </>
    )
}

export default BloodBankPatientDetail
