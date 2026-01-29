import { Box, Grid, Typography } from '@mui/material'
import React, { useState, useEffect } from 'react'
import { IMG_arrow_down, IMG_arrow_up } from '../../../helpers/Img_Constant'
import AdminBloodBankPatientsTable from './AdminBloodBankPatientsTable'
import { useParams } from "react-router-dom";
import api from "../../../Api_interceptor/Api_interceptor";

const AdminBloodBankPatients = (props) => {
    const { isBloodBankDetail } = props;
    const { bloodbank_id } = useParams()
    const [count, setCount] = useState()
    const [loading, setLoading] = useState(false)
    const [totalPage, setTotalPage] = useState(1)
    const [patients, setPatients] = useState([])


    const getBloodBankPatients = async (page, search) => {
        setLoading(true)
        await api.get(`/admin/bloodbank/${bloodbank_id}/patients?page=${page}&search=${search}`).then((res) => {
            setCount(res?.data?.data)
            setTotalPage(res?.data?.data?.totalPages)
            setPatients(res?.data?.data?.bloodbank_Patients)
            setLoading(false)
        }).catch((err) => {
            console.log(err.response.data.data)
            setLoading(false)
        })
    }
    useEffect(() => {
        getBloodBankPatients(1, '')
    }, [])
    return (
        <>
            <Box className='all_donors mt-2'>
                <Box className='donors_count'>
                    <Grid container>
                        <Grid item xs={12} sm={12} md={3} lg={3}>
                            <Box className='dflex item'>
                                <Typography className='fw-6 fs-10 red'>
                                    1.3%
                                    <img src={IMG_arrow_down} alt="" className='ms-1' />
                                </Typography>
                                <Box>
                                    <Typography className='fs-36 fw-7 text-redark'> {count?.requestedPatients ? count?.requestedPatients : 0}</Typography>
                                    <Typography className='fs-16 text-gray'>Requested Patients</Typography>
                                </Box>

                            </Box>
                        </Grid>

                        <Grid item xs={12} sm={12} md={3} lg={3}>
                            <Box className='dflex item'>
                                <Typography className='fw-6 fs-10 green'>
                                    2.3%
                                    <img src={IMG_arrow_up} alt="" className='ms-1' />
                                </Typography>
                                <Box>
                                    <Typography className='fs-36 fw-7 text-redark'>{count?.approvedPatients ? count?.approvedPatients : 0}</Typography>
                                    <Typography className='fs-16 text-gray'>Approved Patients</Typography>
                                </Box>

                            </Box>
                        </Grid>

                        <Grid item xs={12} sm={12} md={3} lg={3}>
                            <Box className='dflex item'>
                                <Typography className='fw-6 fs-10 red'>
                                    1.3%
                                    <img src={IMG_arrow_down} alt="" className='ms-1' />
                                </Typography>
                                <Box>
                                    <Typography className='fs-36 fw-7 text-redark'>{count?.rejectPatients ? count?.rejectPatients : 0}</Typography>
                                    <Typography className='fs-16 text-gray'>Rejected Patients</Typography>
                                </Box>

                            </Box>
                        </Grid>

                        <Grid item xs={12} sm={12} md={3} lg={3}>
                            <Box className='dflex item'>
                                <Typography className='fw-6 fs-10 green'>
                                    1.3%
                                    <img src={IMG_arrow_up} alt="" className='ms-1' />
                                </Typography>
                                <Box>
                                    <Typography className='fs-36 fw-7 text-redark'>{count?.pendingPatients ? count?.pendingPatients : 0}</Typography>
                                    <Typography className='fs-16 text-gray'>Pending Patients</Typography>
                                </Box>

                            </Box>
                        </Grid>
                    </Grid>

                </Box>
                <Box className='mt-3'>
                    <AdminBloodBankPatientsTable
                        isBloodBankDetail={isBloodBankDetail}
                        getBloodBankPatients={getBloodBankPatients}
                        patients={patients}
                        loading={loading}
                        setLoading={setLoading}
                        setPatients={setPatients}
                        totalPage={totalPage}
                    />
                </Box>

            </Box>
        </>
    )
}

export default AdminBloodBankPatients
