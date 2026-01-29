import TabContext from '@mui/lab/TabContext';
import TabList from '@mui/lab/TabList';
import TabPanel from '@mui/lab/TabPanel';
import { Box, Button, Divider, FormControl, Grid, MenuItem, Modal, OutlinedInput, Popover, Select, TextareaAutosize, TextField, Tooltip, Typography } from '@mui/material';
import Tab from '@mui/material/Tab';
import moment from 'moment';
import React, { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import api from '../../../Api_interceptor/Api_interceptor';
import AdminBloodBankBasicInfo from '../../../components/admin/bloodBank/AdminBloodBankBasicInfo';
import AdminBloodBankDashboard from '../../../components/admin/bloodBank/AdminBloodBankDashboard';
import AdminBloodBankDonors from '../../../components/admin/bloodBank/AdminBloodBankDonors';
import AdminBloodBankPatients from '../../../components/admin/bloodBank/AdminBloodBankPatients';
import { IMG_delete, IMG_icon_appoinment, IMG_under } from '../../../helpers/Img_Constant';
import CloseIcon from '@mui/icons-material/Close';
import DatePicker from 'react-datepicker';
import { CustomDatePicker } from '../../../Customization/CustomDatePicker';
import times from '../../../Customization/CustomTime';
import Swal from 'sweetalert2';
import toast from 'react-hot-toast';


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

const BloodBankDetail = () => {
    const navigate = useNavigate()
    const [isFocused, setIsFocused] = useState(false);
    const focusStyle = {
        borderColor: '#3B295D',
        outline: 'none',
    };
    const [anchorEl, setAnchorEl] = useState(null);
    const [value, setValue] = useState('1');
    const { bloodbank_id } = useParams();
    const [bankStatus, setBankStatus] = useState('');
    const [openAppoinment, setOpenAppoinment] = useState(false);
    const [openReject, setOpenReject] = useState(false);
    const [openApprove, setOpenApprove] = useState(false);
    const [rejectReason, setRejectReason] = useState('')
    const [approvePass, setApprovePass] = useState('')
    const [details, setDetails] = useState({
        basic_info: null,
        bloodCounts: null,
        monthlyDonors: [],
        monthlyPatient: [],
        loading: false
    });
    const [appoinmentPayload, setAppoinmentPayload] = useState({
        appoinment_date: null,
        appoinment_time: '',
        location: '',
        meeting_link: '',
        meeting_type: '',
        bloodbank_id,
    })


    const getBloodBankDetails = async () => {
        setDetails((prevDetail) => ({
            ...prevDetail,
            loading: true
        }));
        await api.get(`/admin/bloodbank/${bloodbank_id}`).then((res) => {
            setBankStatus(res?.data?.data?.bloodbank?.status);
            setDetails((prevDetail) => ({
                ...prevDetail,
                basic_info: res.data.data.bloodbank,
                bloodCounts: res.data.data,
                monthlyDonors: res.data?.data?.bloodbank_monthly_donors,
                monthlyPatient: res.data?.data?.bloodbank_monthly_patients
            }));
            setDetails((prevDetail) => ({
                ...prevDetail,
                loading: false
            }));
        }).catch((err) => {
            console.log(err.response.data.data);
            setDetails((prevDetail) => ({
                ...prevDetail,
                loading: false
            }));
        });
    };


    useEffect(() => {
        getBloodBankDetails();
    }, []);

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

    const openAppoinmentHandle = () => setOpenAppoinment(true);
    const closeAppoinmentHandle = () => setOpenAppoinment(false);

    const openRejectHandle = () => setOpenReject(true);
    const closeRejectHandle = () => setOpenReject(false);

    const openApproveHandle = () => setOpenApprove(true);
    const closeApproveHandle = () => setOpenApprove(false);

    const makeAppoinment = async () => {
        console.log(appoinmentPayload)
        await api.post('/admin/bloodbank/make_appoinment', appoinmentPayload).then((res) => {
            setBankStatus(res?.data?.data?.user?.status)
            setAppoinmentPayload({
                appoinment_date: null,
                appoinment_time: '',
                location: '',
                meeting_link: '',
                meeting_type: '',
            })
            closeAppoinmentHandle()
            Swal.fire({
                title: "Sent Schedule",
                text: res.data.data.msg,
                icon: "success"
            });
        }).catch((err) => {
            toast.error(err.response.data.data.msg)
        })
    }

    const rejectBloodBank = async () => {

        const payload = {
            "name": details?.basic_info?.name,
            "email": details?.basic_info?.email,
            "reason": rejectReason
        }
        await api.post(`admin/register_bloodbank/reject/${bloodbank_id}`, payload).then((res) => {
            setBankStatus('rejected')
            setRejectReason('')
            closeRejectHandle()
            Swal.fire({
                title: "BloodBank has been rejected",
                text: res.data.data.msg,
                icon: "success"
            });
        }).catch((err) => {
            toast.error(err.response.data.data.msg)
        })
    }

    const approvePassword = async () => {
        const payload = {
            "name": details?.basic_info?.name,
            "email": details?.basic_info?.email,
            "password": approvePass
        }
        await api.post(`admin/register_bloodbank/${bloodbank_id}`, payload).then((res) => {
            setBankStatus(res?.data?.data?.user?.status)
            setApprovePass('')
            closeApproveHandle()
            Swal.fire({
                title: "Approve Successfully",
                text: res.data.data.msg,
                icon: "success"
            });
        }).catch((err) => {
            toast.error(err.response.data.data.msg)
        })
    }


    const deleteBloodBank = async () => {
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
                await api.delete(`/admin/bloodbank/${bloodbank_id}`).then((res) => {
                    if (res.status === 200) {
                        Swal.fire({
                            title: "Deleted!",
                            text: "Blood Bank has been deleted.",
                            icon: "success"
                        });
                        navigate('/admin/blood-banks')
                    }

                }).catch((err) => {
                    toast.error(err.response.data.data.msg)
                })
            }
        });

    }



    return (
        <>
            <Box>
                <Box className='standard_user_detail'>
                    <Box className='user_info flex_space_between mb-2'>
                        <Box className='dflex details'>
                            <img src={details?.basic_info?.profile_url} alt="" width='250px' />
                            <Box>
                                <Typography className='fs-14 text-gray fw-5'>Applied Date:
                                    <span className='text-black fw-6 ps-2'>
                                        {details?.basic_info?.createdAt ? moment(details?.basic_info?.createdAt).format('MMM DD, YYYY') : "-- --"}
                                    </span>
                                </Typography>
                                <Typography className='fs-30 fw-7 text-black' maxWidth={420}>
                                    {details?.basic_info?.name ? details?.basic_info?.name : "-- --"}
                                </Typography>
                                <Typography className='fs-14 text-gray fw-5'>Owner Name:
                                    <span className='text-black fw-6'>     {details?.basic_info?.bank_owner ? details?.basic_info?.bank_owner : "-- --"}
                                    </span>
                                </Typography>
                            </Box>
                        </Box>
                        <Box className='actions'>
                            <Box className='dflex buttons'>
                                <Button
                                    aria-describedby={id} onClick={handleClick}
                                    className={`btn_standard text_capitalize fs-12  fw-6 ${bankStatus}`}>
                                    <span className='me-1'>{bankStatus}</span>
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
                                >
                                    <Box className='p-1 pt-2'>
                                        <Button
                                            onClick={() => { openApproveHandle(); handleClose(); }}
                                            disabled={bankStatus === 'approved' ? true : false}
                                            className={`standard_pop approve_pop text_capitalize fs-14 fw-6`}>
                                            Approve
                                        </Button>
                                    </Box>
                                    <Box className=' p-1 pt-0 pb-2'>
                                        <Button
                                            disabled={bankStatus === 'rejected' ? true : false}
                                            onClick={() => { openRejectHandle(); handleClose(); }}
                                            className=' standard_pop reject_pop text_capitalize fs-14 fw-6'>
                                            Reject
                                        </Button>
                                    </Box>
                                </Popover>
                                <Button
                                    onClick={deleteBloodBank}
                                    className='btn_outlined text_capitalize fs-12 fw-6'>
                                    <img src={IMG_delete} alt="" />
                                    <span >Delete</span>
                                </Button>
                            </Box>
                            <Button
                                onClick={openAppoinmentHandle}
                                className='btn_standard mt-2 text_capitalize appoinment fw-6'>
                                <div className='me-1 text'>Create Appointment</div>
                                <img src={IMG_icon_appoinment} alt="" />
                            </Button>

                        </Box>
                    </Box>
                    <Divider className='mb-2' />
                    <TabContext value={value}>
                        <Box sx={{ borderBottom: 1, borderColor: 'divider' }}>
                            <TabList onChange={handleChange} aria-label="lab API tabs example">
                                <Tab className='text_capitalize text-gray fs-14 fw-6' label="Basic Information" value="1" />
                                {details?.basic_info?.status && bankStatus === 'approved' && <Tab className='text_capitalize text-gray fs-14 fw-6 ms-0' label="Dashboard" value="2" />}
                                {details?.basic_info?.status && bankStatus === 'approved' && <Tab className='text_capitalize text-gray fs-14 fw-6 ms-0' label="All Donors" value="3" />}
                                {details?.basic_info?.status && bankStatus === 'approved' && <Tab className='text_capitalize text-gray fs-14 fw-6 ms-0' label="All Patients" value="4" />}

                            </TabList>
                        </Box>
                        <Box className='mt-3'>
                            <TabPanel value="1" sx={{ p: 0 }}>
                                <AdminBloodBankBasicInfo basic_info={details?.basic_info} getBloodBankDetails={getBloodBankDetails} />
                            </TabPanel>
                            {details?.basic_info?.status && bankStatus === 'approved' &&
                                <>
                                    <TabPanel value="2" sx={{ p: 0 }}>
                                        <AdminBloodBankDashboard
                                            bloodCounts={details?.bloodCounts}
                                            getBloodBankDetails={getBloodBankDetails}
                                            monthlyDonors={details?.monthlyDonors}
                                            monthlyPatient={details?.monthlyPatient}
                                        />
                                    </TabPanel>
                                    <TabPanel value="3" sx={{ p: 0 }}>
                                        <AdminBloodBankDonors
                                            isBloodBankDetail={details?.basic_info}
                                        />
                                    </TabPanel>
                                    <TabPanel value="4" sx={{ p: 0 }}>
                                        <AdminBloodBankPatients
                                            isBloodBankDetail={details?.basic_info}
                                        />
                                    </TabPanel>
                                </>
                            }
                        </Box>
                    </TabContext>
                </Box>
            </Box>

            {/* Appoinment Modal */}
            <Modal
                open={openAppoinment}
                onClose={closeAppoinmentHandle}
                aria-labelledby="modal-modal-title"
                aria-describedby="modal-modal-description"
                className='modalWindow'
            >
                <Box className='bg_gray appoinmentModal'>
                    <Box className='flex_space_between'>
                        <Typography variant='h4' className='fw-7'>Make Appointment</Typography>
                        <Typography className='c-pointer' onClick={closeAppoinmentHandle}>
                            <CloseIcon />
                        </Typography>
                    </Box>
                    <Grid container columnSpacing={1} rowSpacing={1} className='mt-1'>
                        <Grid item sm={12} xs={12} md={6} lg={6}>
                            <Typography className="fs-14 fw-6 text-dark mb-1">Blood Bank Name</Typography>
                            <TextField
                                fullWidth
                                type='text'
                                placeholder='Name'
                                disabled={true}
                                value={details?.basic_info?.name}
                            />
                        </Grid>
                        <Grid item sm={12} xs={12} md={6} lg={6}>
                            <Typography className="fs-14 fw-6 text-dark mb-1">Blood Bank Email</Typography>
                            <TextField
                                fullWidth
                                type='text'
                                placeholder='email'
                                disabled={true}
                                value={details?.basic_info?.email}
                            />
                        </Grid>
                        <Grid item sm={12} xs={12} md={12} lg={12}>
                            <Typography className="fs-14 fw-6 text-dark mb-1">Meeting Type</Typography>
                            <FormControl fullWidth>
                                <Select
                                    className='bg_white'
                                    value={appoinmentPayload?.meeting_type}
                                    onChange={(e) => setAppoinmentPayload((prev) => ({
                                        ...prev,
                                        meeting_type: e.target.value
                                    }))}
                                    input={<OutlinedInput />}
                                >
                                    <MenuItem value='' disabled>Select Meeting Type</MenuItem>
                                    <MenuItem value='physical'>Physical</MenuItem>
                                    <MenuItem value='online'>Online</MenuItem>
                                </Select>
                            </FormControl>
                        </Grid>
                        <Grid item sm={12} xs={12} md={6} lg={6}>
                            <Typography className="fs-14 fw-6 text-dark mb-1">Date</Typography>
                            <DatePicker
                                selected={appoinmentPayload?.appoinment_date}
                                onChange={date => setAppoinmentPayload((prev) => ({
                                    ...prev,
                                    appoinment_date: date
                                }))}
                                customInput={<CustomDatePicker />}
                                minDate={new Date()}
                                dateFormat='MMM DD, YYYY'
                                className='c-pointer w-100'
                            />
                        </Grid>

                        <Grid item sm={12} xs={12} md={6} lg={6}>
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
                        {
                            appoinmentPayload?.meeting_type === 'physical' ? <>
                                <Grid item sm={12} xs={12} md={12} lg={12}>
                                    <Typography className="fs-14 fw-6 text-dark mb-1">Meeting Address</Typography>
                                    <TextField
                                        fullWidth
                                        name="address"
                                        value={appoinmentPayload?.location}
                                        onChange={(e) => setAppoinmentPayload((prev) => ({
                                            ...prev,
                                            location: e.target.value
                                        }))}
                                        placeholder='Address'
                                    />
                                </Grid>
                            </> : appoinmentPayload?.meeting_type === 'online' ? <>
                                <Grid item sm={12} xs={12} md={12} lg={12}>
                                    <Typography className="fs-14 fw-6 text-dark mb-1">Meeting Link</Typography>
                                    <TextField
                                        fullWidth
                                        name="meetingLink"
                                        value={appoinmentPayload?.meeting_link}
                                        onChange={(e) => setAppoinmentPayload((prev) => ({
                                            ...prev,
                                            meeting_link: e.target.value
                                        }))}
                                        placeholder='Meeting Link'
                                    />
                                </Grid>
                            </> : <></>
                        }


                    </Grid>
                    <Box className='flex_space_between mt-2'>
                        <Button
                            onClick={closeAppoinmentHandle}
                            className='btn_outlined fw-6 text_capitalize' sx={{ width: '120px' }}>
                            Cancel
                        </Button>
                        <Button
                            onClick={makeAppoinment}
                            className='btn_standard fw-6 text_capitalize' sx={{ width: '120px' }}>
                            Send
                        </Button>

                    </Box>
                </Box>
            </Modal>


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
                            <Typography className="fs-14 fw-6 text-dark mb-1">Blood Bank Name</Typography>
                            <TextField
                                fullWidth
                                type='text'
                                placeholder='Name'
                                disabled={true}
                                value={details?.basic_info?.name}
                            />
                        </Grid>
                        <Grid item sm={12} xs={12} md={6} lg={6}>
                            <Typography className="fs-14 fw-6 text-dark mb-1">Blood Bank Email</Typography>
                            <TextField
                                fullWidth
                                type='text'
                                placeholder='email'
                                disabled={true}
                                value={details?.basic_info?.email}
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
                            onClick={rejectBloodBank}
                            className='btn_standard fw-6 text_capitalize' sx={{ width: '120px' }}>
                            Send
                        </Button>

                    </Box>
                </Box>
            </Modal>

            {/* Approved Bank */}

            <Modal
                open={openApprove}
                onClose={closeApproveHandle}
                aria-labelledby="modal-modal-title"
                aria-describedby="modal-modal-description"
                className='modalWindow'
            >
                <Box className='bg_gray appoinmentModal'>
                    <Box className='flex_space_between'>
                        <Typography variant='h4' className='fw-7'>Generate Password</Typography>
                        <Typography className='c-pointer' onClick={closeApproveHandle}>
                            <CloseIcon />
                        </Typography>
                    </Box>
                    <Grid container columnSpacing={1} rowSpacing={1} className='mt-1'>
                        <Grid item sm={12} xs={12} md={4} lg={4}>
                            <Typography className="fs-14 fw-6 text-dark mb-1">Blood Bank Name</Typography>
                            <TextField
                                fullWidth
                                type='text'
                                placeholder='Name'
                                disabled={true}
                                value={details?.basic_info?.name}
                            />
                        </Grid>
                        <Grid item sm={12} xs={12} md={4} lg={4}>
                            <Typography className="fs-14 fw-6 text-dark mb-1">Blood Bank Email</Typography>
                            <TextField
                                fullWidth
                                type='text'
                                placeholder='email'
                                disabled={true}
                                value={details?.basic_info?.email}
                            />
                        </Grid>
                        <Grid item sm={12} xs={12} md={4} lg={4}>
                            <Typography className="fs-14 fw-6 text-dark mb-1">Password</Typography>
                            <TextField
                                fullWidth
                                type='text'
                                placeholder='email'
                                value={approvePass}
                                onChange={(e) => setApprovePass(e.target.value)}
                            />
                        </Grid>


                    </Grid>
                    <Box className='flex_space_between mt-2'>
                        <Button
                            onClick={closeApproveHandle}
                            className='btn_outlined fw-6 text_capitalize' sx={{ width: '120px' }}>
                            Cancel
                        </Button>
                        <Button
                            onClick={approvePassword}
                            className='btn_standard fw-6 text_capitalize' sx={{ width: '120px' }}>
                            Send
                        </Button>

                    </Box>
                </Box>
            </Modal>
        </>

    );
}

export default BloodBankDetail;
