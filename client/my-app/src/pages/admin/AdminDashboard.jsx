import { Box, Container, Divider, Grid, Typography } from '@mui/material'
import React, { useEffect, useState } from 'react'
import { IMG_blue_chart, IMG_green_chart, IMG_yellow_chart } from '../../helpers/Img_Constant'
import AdminPieChart from '../../components/Graps/AdminPieChart'
import api from '../../Api_interceptor/Api_interceptor'
import { useNavigate } from 'react-router-dom'
import AdminLineChart from '../../components/Graps/AdminLineChart'

const AdminDashboard = () => {
    const navigate = useNavigate()
    const [dashboard, setDashboard] = useState({
        recentDonors: [],
        recentPatients: [],
        totalPatientsCount: null,
        totalDonorsCount: null,
        totalBloodbanksCount: null,
        bloodbankStatusCounts: [],
        bloodbankMonthly: [],
        donorMonthly: [],
        patientMonthly: [],
        loading: false
    })
    const getDashboard = async () => {
        await api.get('/admin/dashboard').then((res) => {
            setDashboard((prev) => ({
                ...prev,
                recentDonors: res.data?.data?.recentDonors,
                recentPatients: res.data?.data?.recentPatients,
                totalPatientsCount: res.data?.data?.totalPatientsCount,
                totalDonorsCount: res.data?.data?.totalDonorsCount,
                totalBloodbanksCount: res.data?.data?.totalBloodbanksCount,
                bloodbankStatusCounts: res.data?.data?.bloodbankStatusCounts,
                bloodbankMonthly: res.data?.data?.bloodbanksMonthlyCount,
                donorMonthly: res.data?.data?.donorsMonthlyCount,
                patientMonthly: res.data?.data?.patientsMonthlyCount,
            }))
        }).catch((err) => {
            console.log(err.response.data.message)
        })
    }
    useEffect(() => {
        getDashboard()
    }, [])

    return (
        <Box>
            <Grid container columnSpacing={2}>
                <Grid item xs={12} sm={12} md={8.5} lg={8.5}>
                    <Grid container rowSpacing={2} columnSpacing={2}>
                        <Grid item sx={12} sm={12} md={4} lg={4}>
                            <Box className='bg_white text-center pt-3 br-10' sx={{ maxHeight: '170px' }}>
                                <Typography className='fs-14 text-gray'>Blood Banks</Typography>
                                <Typography className='fs-20 text-black fw-5 mb-1'>{dashboard?.totalBloodbanksCount ? dashboard?.totalBloodbanksCount : "-- --"}</Typography>
                                {
                                    dashboard?.bloodbankMonthly.length !== 0 && (<AdminLineChart color='#1FD286' name='Blood Banks' data={dashboard?.bloodbankMonthly} />)
                                }
                            </Box>
                        </Grid>
                        <Grid item sx={12} sm={12} md={4} lg={4}>
                            <Box className='bg_white text-center py-2 br-10' sx={{ maxHeight: '170px' }}>
                                <Typography className='fs-14 text-gray'>Donors</Typography>
                                <Typography className='fs-20 text-black fw-5 mb-1'>{dashboard?.totalDonorsCount ? dashboard?.totalDonorsCount : "-- --"}</Typography>
                                {
                                    dashboard?.donorMonthly.length !== 0 && (<AdminLineChart color='#FFC700' name='Donors' data={dashboard?.donorMonthly} />)
                                }
                            </Box>
                        </Grid>
                        <Grid item sx={12} sm={12} md={4} lg={4}>
                            <Box className='bg_white text-center py-2 br-10' sx={{ maxHeight: '170px' }}>
                                <Typography className='fs-14 text-gray'>Patients</Typography>
                                <Typography className='fs-20 text-black fw-5 mb-1'>{dashboard?.totalPatientsCount ? dashboard?.totalPatientsCount : "-- --"}</Typography>
                                {
                                    dashboard?.patientMonthly.length !== 0 && (<AdminLineChart color='#1E5EFF' name='Patients' data={dashboard?.patientMonthly} />)
                                }

                            </Box>
                        </Grid>
                    </Grid>
                    <Box className='pie_chart mt-2'>
                        <Box className='bg_white br-10 mt-1' sx={{ float: 'right' }}>
                            {
                                dashboard?.bloodbankStatusCounts && (<AdminPieChart counts={dashboard?.bloodbankStatusCounts} />)
                            }

                        </Box>
                    </Box>
                </Grid>
                <Grid item xs={12} sm={12} md={3.5} lg={3.5}>
                    <Box className='recent-donors bg_white pt-3 pb-2 br-10'>
                        <Container>
                            <Typography className='text-black fs-14 fw-6 pb-2'>Recent Donors</Typography>
                            {
                                dashboard?.recentDonors.map((item, i) => {
                                    return (
                                        <>
                                            <Divider />
                                            <Box className='flex_space_between pt-2 pb-2'>
                                                <Box className='c-pointer'
                                                    onClick={() => navigate(`/admin/donor-details/${item?._id}`)}>
                                                    <Typography className='fs-14 text-gray fw-5'>{item?.name ? item?.name : item?.first_name ? `${item?.first_name} ${item?.last_name}` : '-- --'}</Typography>
                                                    <Typography className='fs-12 text-gray'>{item?.address ? item?.address : '-- --'}</Typography>
                                                </Box>
                                                <Box>
                                                    <Typography className='fs-14 text-lightRed fw-6'>{item?.bloodType ? item?.bloodType : '-- --'}</Typography>
                                                </Box>
                                            </Box>
                                        </>
                                    )
                                })
                            }

                        </Container>
                    </Box>

                    <Box className='recent-donors bg_white pt-3 pb-2 mt-3 br-10'>
                        <Container>
                            <Typography className='text-black fs-14 fw-6 pb-2 '>Recent Patients</Typography>
                            {
                                dashboard?.recentPatients.map((item, i) => {
                                    return (
                                        <>
                                            <Divider />
                                            <Box className='flex_space_between pt-2 pb-2'>
                                                <Box className='c-pointer' onClick={() => navigate(`/admin/patient-details/${item?._id}`)} >
                                                    <Typography className='fs-14 text-gray fw-5'>{item?.name ? item?.name : item?.first_name ? `${item?.first_name} ${item?.last_name}` : '-- --'}</Typography>
                                                    <Typography className='fs-12 text-gray'>{item?.address ? item?.address : '-- --'}</Typography>
                                                </Box>
                                                <Box>
                                                    <Typography className='fs-14 text-lightRed fw-6'>{item?.bloodType ? item?.bloodType : '-- --'}</Typography>
                                                </Box>
                                            </Box>
                                        </>
                                    )
                                })
                            }


                        </Container>
                    </Box>
                </Grid>
            </Grid>
        </Box>
    )
}

export default AdminDashboard
