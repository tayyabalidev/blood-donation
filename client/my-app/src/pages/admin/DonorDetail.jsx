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
} from '@mui/material';
import Tab from '@mui/material/Tab';
import React, { useEffect, useState } from 'react';
import StandardTable from '../../components/common/StandardTable';
import { IMG_delete, IMG_Dropdownicon, IMG_under, IMG_user } from '../../helpers/Img_Constant';
import AdminDonorPersonalDetails from '../../components/admin/donor/AdminDonorPersonalDetails';
import AdminDonorHistoryTable from '../../components/admin/donor/AdminDonorHistoryTable';
import { useParams } from 'react-router-dom';
import api from '../../Api_interceptor/Api_interceptor'
import toast from 'react-hot-toast';
import moment from 'moment';

const DonorDetail = () => {
    const { donor_id } = useParams()
    const [value, setValue] = useState('1');
    const [donorDetail, setDonorDetail] = useState()
    const [loading, setLoading] = useState(false)



    const getDonor = async () => {
        setLoading(true)
        await api.get(`admin/donor/${donor_id}`).then((res) => {
            setDonorDetail(res.data.data.donor)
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
    return (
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


                </Box>
                <Divider className='mb-2' />

                {/* <Box sx={{ width: '100%', typography: 'body1' }}> */}
                <TabContext value={value}>
                    <Box sx={{ borderBottom: 1, borderColor: 'divider' }}>
                        <TabList onChange={handleChange} aria-label="lab API tabs example">
                            <Tab className='text_capitalize text-gray fs-14 fw-6 ms-0' label="Personal Information" value="1" />
                            <Tab className='text_capitalize text-gray fs-14 fw-6' label="Donation History" value="2" />

                        </TabList>
                    </Box>
                </TabContext>

                {/* </Box> */}

            </Box>
            <Box className='mt-3'>
                <TabContext value={value}>

                    <TabPanel value="1" sx={{ p: 0 }}>
                        <AdminDonorPersonalDetails donorDetail={donorDetail} />
                    </TabPanel>

                    <TabPanel value="2" sx={{ p: 0 }}>
                        <AdminDonorHistoryTable donorDetail={donorDetail} />
                    </TabPanel>
                </TabContext>
            </Box>
        </Box>
    )
}

export default DonorDetail
