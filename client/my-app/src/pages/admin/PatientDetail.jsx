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
import React, { useState, useEffect } from 'react';
import StandardTable from '../../components/common/StandardTable';
import { IMG_delete, IMG_Dropdownicon, IMG_under, IMG_user } from '../../helpers/Img_Constant';
import AdminPatientPersonalDetail from '../../components/admin/patient/AdminPatientPersonalDetail';
import AdminPatientHistoryTable from '../../components/admin/patient/AdminPatientHistoryTable';
import { useParams } from 'react-router-dom';
import toast from 'react-hot-toast';
import api from '../../Api_interceptor/Api_interceptor';
import moment from 'moment'

const PatientDetail = () => {
    const [value, setValue] = useState('1');
    const { patient_id } = useParams()

    const [patientDetail, setPatientDetail] = useState()
    const [loading, setLoading] = useState(false)



    const getPatient = async () => {
        setLoading(true)
        await api.get(`admin/patient/${patient_id}`).then((res) => {
            setPatientDetail(res.data.data.patient)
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
    return (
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
                        <AdminPatientPersonalDetail patientDetail={patientDetail} />
                    </TabPanel>

                    <TabPanel value="2" sx={{ p: 0 }}>
                        <AdminPatientHistoryTable patientDetail={patientDetail} />
                    </TabPanel>
                </TabContext>
            </Box>
        </Box>
    )
}

export default PatientDetail
