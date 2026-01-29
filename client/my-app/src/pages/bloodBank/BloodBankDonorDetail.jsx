import TabContext from '@mui/lab/TabContext';
import TabList from '@mui/lab/TabList';
import TabPanel from '@mui/lab/TabPanel';
import {
    Box,
    Button,
    Divider,
    Grid,
    Typography,
    Table,
    TableBody,
    TableCell,
    TableContainer,
    TableHead,
    TableRow,
    Menu,
    MenuItem,
    Popover,
    Modal,
    TextField,
    FormControl,
    Select,
    OutlinedInput,
    TextareaAutosize,
} from '@mui/material';
import Tab from '@mui/material/Tab';
import React, { useEffect, useState } from 'react';
import StandardTable from '../../components/common/StandardTable';
import { IMG_delete, IMG_Dropdownicon, IMG_icon_appoinment, IMG_under, IMG_user } from '../../helpers/Img_Constant';
import DonorPersonalDetail from '../../components/bloodbank/donor/DonorPersonalDetail';
import DonationHistoryTable from '../../components/bloodbank/donor/DonationHistoryTable';
import { useNavigate, useParams } from 'react-router-dom';
import api from '../../Api_interceptor/Api_interceptor';
import toast from 'react-hot-toast';
import moment from 'moment';
import Swal from 'sweetalert2';
import CloseIcon from '@mui/icons-material/Close';
import DatePicker from 'react-datepicker';
import { CustomDatePicker } from '../../Customization/CustomDatePicker';
import times from '../../Customization/CustomTime';

const BloodBankDonorDetail = () => {
    const navigate = useNavigate()
    const { donor_id } = useParams()
    const [value, setValue] = useState('1');
    const [donorDetail, setDonorDetail] = useState()
    const [loading, setLoading] = useState(false)
    const [donorStatus, setDonorStatus] = useState('');
    const [anchorEl, setAnchorEl] = useState(null);
    const [isFocused, setIsFocused] = useState(false);
    const focusStyle = {
        borderColor: '#3B295D',
        outline: 'none',
    };



    const getDonor = async () => {
        setLoading(true)
        await api.get(`bloodbank/donor/${donor_id}`).then((res) => {
            setDonorDetail(res.data.data.donor)
            setDonorStatus(res.data.data.donor?.status)
            setLoading(false)
        }).catch((err) => {
            toast.error(err.response.data.data, msg)
            setLoading(false)
        })
    }

    useEffect(() => {
        getDonor()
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

    const deleteDonor = async () => {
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
                await api.delete(`/bloodbank/donor/${donor_id}`).then((res) => {
                    if (res.status === 200) {
                        navigate('/blood-bank/donors')
                        Swal.fire({
                            title: "Deleted!",
                            text: "Donor has been deleted.",
                            icon: "success"
                        });
                    }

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
            donor_id: donorDetail?._id,
            schedule_date: appoinmentPayload?.appoinment_date,
            schedule_time: appoinmentPayload?.appoinment_time
        }
        await api.post('/bloodbank/donor/send_schedule', payload).then((res) => {
            setDonorStatus(res.data?.data?.donor?.status)
            toast.success(res.data?.data?.msg)
            closeScheduleHandle()
        }).catch((err) => {
            toast.error(err.response.data.data.msg)
        })
    }

    const donationComplete = async () => {
        Swal.fire({
            title: "Are you sure?",
            text: "Process will complete..",
            icon: "warning",
            showCancelButton: true,
            confirmButtonColor: "#3085d6",
            cancelButtonColor: "#d33",
            confirmButtonText: "Yes, complete it!"
        }).then(async (result) => {
            if (result.isConfirmed) {
                await api.put(`/bloodbank/donor/complete_process`, { donor_id: donorDetail?._id }).then((res) => {
                    if (res.status === 200) {
                        setDonorStatus(res.data?.data?.donor?.status)
                        toast.success(res.data?.data?.msg)

                        Swal.fire({
                            title: "Deleted!",
                            text: "Donation has been completed and blood added",
                            icon: "success"
                        });
                    }

                }).catch((err) => {
                    toast.error(err.response.data.data.msg)
                })
            }
        });
    }


    const [openReject, setOpenReject] = useState(false);
    const [rejectReason, setRejectReason] = useState('')
    const openRejectHandle = () => setOpenReject(true);
    const closeRejectHandle = () => setOpenReject(false);

    const rejectDonorRequest = async () => {

        const payload = {
            "donor_id": donorDetail?._id,
            "email": donorDetail?.email,
            "reason": rejectReason
        }
        await api.post(`/bloodbank/reject-donor`, payload).then((res) => {
            setDonorStatus('rejected')
            setRejectReason('')
            closeRejectHandle()
            Swal.fire({
                title: "Donor Request has been rejected",
                text: res.data.data.msg,
                icon: "success"
            });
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
                            <img src={donorDetail?.profile_url} alt="" width='180px' height='180px' />
                            <Box>
                                <Typography className='fs-14 text-gray fw-5'>Applied Date:
                                    <span className='text-black fw-6'>{donorDetail?.createdAt ? moment(donorDetail?.createdAt).format('MMM DD, YYYY') : '-- --'}</span>
                                </Typography>
                                <Typography className='fs-36 fw-7 text-black'>
                                    {
                                        donorDetail?.name ? donorDetail?.name : donorDetail?.first_name || donorDetail?.last_name ? <>{donorDetail?.first_name} {donorDetail?.last_name}</> : '-- --'
                                    }

                                </Typography>
                                <Box className='dflex' sx={{ alignItems: 'center', gap: '5px', marginTop: '-10px' }}>
                                    <Typography className='fs-14 text-gray fw-5'>Blood Group: </Typography>
                                    <Typography className='text-lightRed fw-7 fs-48'> {
                                        donorDetail?.bloodType ? donorDetail?.bloodType : '-- --'
                                    }</Typography>
                                </Box>

                            </Box>
                        </Box>
                        {/* <Box className='actions'>
                        <Button className={` btn_standard text_capitalize ${donorDetail?.status && donorDetail?.status} fw-6`}>
                            <span className='me-1'>{
                                donorDetail?.status ? donorDetail?.status : '-- --'
                            }</span>
                            <img src={IMG_under} alt="" className='pt-1' />
                        </Button>
                        <Button
                            onClick={deleteDonor}
                            className='btn_outlined text_capitalize mt-2 delete fw-6'>
                            <img src={IMG_delete} alt="" />
                            <span className='ms-1 pt-1'>Delete</span>

                        </Button>
                    </Box> */}
                        <Box className='actions'>
                            <Box className='dflex buttons'>
                                <Button
                                    sx={{ minWidth: '170px' }}
                                    aria-describedby={id} onClick={handleClick}
                                    className={`btn_standard text_capitalize fs-12  fw-6 ${donorStatus}`}>
                                    <span className='me-1'>{
                                        donorStatus === 'requested' ? 'Requested'
                                            : donorStatus === 'pending' ? 'Schedule Sent'
                                                : donorStatus === 'approved' ? 'Donation Completed'
                                                    : donorStatus === 'rejected' ? 'Request Canelled' : ''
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
                                        donorStatus === 'requested' && (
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
                                        donorStatus === 'pending' && (
                                            <>
                                                <Box className='p-1 pt-2'>
                                                    <Button

                                                        onClick={donationComplete}
                                                        // disabled={bankStatus === 'approved' ? true : false}
                                                        className={`standard_pop approve_pop text_capitalize fs-14 fw-6`}>
                                                        Donation Complete?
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
                                        donorStatus === 'rejected' && (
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
                                    onClick={deleteDonor}
                                    className='btn_outlined text_capitalize fs-12 fw-6'>
                                    <img src={IMG_delete} alt="" />
                                    <span >Delete</span>
                                </Button>
                            </Box>
                            {
                                donorStatus === 'requested' && (
                                    <Button
                                        onClick={openScheduleHandle}
                                        className='btn_standard mt-2 text_capitalize appoinment fw-6'>
                                        <div className='me-1 text'>Make Schedule</div>
                                        <img src={IMG_icon_appoinment} alt="" />
                                    </Button>
                                )
                            }
                            {
                                donorStatus === 'rejected' && (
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
                    <TabContext value={value}>
                        <Box sx={{ borderBottom: 1, borderColor: 'divider' }}>
                            <TabList onChange={handleChange} aria-label="lab API tabs example">
                                <Tab className='text_capitalize text-gray fs-14 fw-6 ms-0' label="Personal Information" value="1" />
                                <Tab className='text_capitalize text-gray fs-14 fw-6' label="Donation History" value="2" />

                            </TabList>
                        </Box>
                    </TabContext>
                </Box>
                <Box className='mt-3'>
                    <TabContext value={value}>

                        <TabPanel value="1" sx={{ p: 0 }}>
                            <DonorPersonalDetail donorDetail={donorDetail} />
                        </TabPanel>

                        <TabPanel value="2" sx={{ p: 0 }}>
                            <DonationHistoryTable donorDetail={donorDetail} />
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
                                    <Typography className='fs-14 fw-5 text-gray '>Donor Name</Typography>
                                </TableCell>
                                <TableCell className='table-cell text-capitalize' align='left' sx={{ border: 'none !important' }} >
                                    <Typography className='fs-16 fw-5 text-black'>{donorDetail?.name ? donorDetail?.name : donorDetail?.first_name ? `${donorDetail?.first_name} ${donorDetail?.last_name}` : '-- --'}</Typography>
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
                                    <Typography className='fs-16 fw-5 text-black'>{donorDetail?.bank?.name ? donorDetail?.bank?.name : '-- --'}</Typography>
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
                                    <Typography className='fs-16 fw-5 text-black'>{donorDetail?.bloodType ? donorDetail?.bloodType : '-- --'}</Typography>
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
                                    <Typography className='fs-16 fw-5 text-black'>{donorDetail?.address ? donorDetail?.address : '-- --'}</Typography>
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
                            <Typography className="fs-14 fw-6 text-dark mb-1">Donor Name</Typography>
                            <TextField
                                fullWidth
                                type='text'
                                placeholder='Name'
                                disabled={true}
                                value={donorDetail?.name ? donorDetail?.name : donorDetail?.first_name ? `${donorDetail?.first_name} ${donorDetail?.last_name}` : ''}

                            />
                        </Grid>
                        <Grid item sm={12} xs={12} md={6} lg={6}>
                            <Typography className="fs-14 fw-6 text-dark mb-1">Donor Email</Typography>
                            <TextField
                                fullWidth
                                type='text'
                                placeholder='email'
                                disabled={true}
                                value={donorDetail?.email}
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
                            onClick={rejectDonorRequest}
                            className='btn_standard fw-6 text_capitalize' sx={{ width: '120px' }}>
                            Send
                        </Button>

                    </Box>
                </Box>
            </Modal>
        </>
    )
}

export default BloodBankDonorDetail
