import { Box, CircularProgress, Container, Grid, Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Typography } from '@mui/material'
import React, { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import api from '../../Api_interceptor/Api_interceptor'
import moment from 'moment'
import AdminPieChart from '../../components/Graps/AdminPieChart'

const BloodBankDashboard = () => {
    const navigate = useNavigate()
    const [dashboard, setDashboard] = useState({
        recentDonors: [],
        donorStatusCounts: [],
        loading: false
    })
    const getDashboard = async () => {
        setDashboard((prev) => ({
            ...prev,
            loading: true
        }))
        await api.get('/bloodbank/dashboard').then((res) => {
            setDashboard((prev) => ({
                ...prev,
                recentDonors: res.data?.data?.recentDonors,
                donorStatusCounts: res.data?.data?.donorStatusCounts,
                loading: false
            }))
        }).catch((err) => {
            console.log(err.response.data.message)
            setDashboard((prev) => ({
                ...prev,
                loading: false
            }))
        })
    }
    useEffect(() => {
        getDashboard()
    }, [])
    return (
        <Box>
            <Grid container columnSpacing={2} >
                <Grid item xs={12} sm={12} md={8} lg={8}>
                    <Box className='single_table bg_white py-2 br-10'>
                        <Container>
                            <Typography className='fs-24 fw-6 text-black'>Recent Donors</Typography>
                            <Box className='single_table'>
                                <TableContainer className='table'>
                                    <Table aria-label="simple table" className='table-border'>
                                        <TableHead className='table-head'>
                                            <TableRow className='table-row' >
                                                <TableCell className='table-cell ps-0 fs-14 fw-6' align='left' >Name</TableCell>
                                                <TableCell className='table-cell fs-14 fw-6' align='left' >Contact</TableCell>
                                                <TableCell className='table-cell fs-14 fw-6' align='center'>Gender / DOB </TableCell>
                                                <TableCell className='table-cell fs-14 fw-6 ps-0' align='center'>Blood Group</TableCell>
                                            </TableRow>
                                        </TableHead>
                                        <TableBody className='table-body'>
                                            {
                                                dashboard?.loading ? <>
                                                    <TableRow>
                                                        <TableCell colSpan={12} align="center">
                                                            <CircularProgress />
                                                        </TableCell>
                                                    </TableRow>
                                                </> : <>{
                                                    dashboard.recentDonors?.length === 0 ? <>
                                                        <TableCell colSpan={4} align="center">
                                                            No Donor For this bank
                                                        </TableCell>
                                                    </> : <>
                                                        {
                                                            dashboard.recentDonors?.map((obj, i) => {
                                                                return (
                                                                    <TableRow className='table-row' key={i}>
                                                                        <TableCell className='table-cell text-capitalize c-pointer' align='left' onClick={() => navigate(`/blood-bank/donor-details/${obj?._id}`)} >
                                                                            <Typography className='fs-14 fw-5 text-gray'>
                                                                                {
                                                                                    obj?.name ? obj.name : obj?.first_name ? <>{obj?.first_name} {obj?.last_name}</> : '-- --'
                                                                                }
                                                                            </Typography>
                                                                            <Typography className='fs-12 text-gray'>{obj?.address ? obj?.address : "-- --"}</Typography>
                                                                        </TableCell>

                                                                        <TableCell className='table-cell' align='left'>

                                                                            <Typography className='fs-14 fw-5 text-gray'>{obj?.phone ? obj?.phone : "-- --"}</Typography>
                                                                            <Typography className='fs-12 text-gray'>{obj?.email ? obj?.email : "-- --"}</Typography>
                                                                        </TableCell>
                                                                        <TableCell className='table-cell' align='center' >
                                                                            <Typography className='fs-14 fw-5 text-gray'>{obj?.gender ? obj?.gender : "-- --"}</Typography>
                                                                            <Typography className='fs-12 text-gray'>{obj?.date_of_birth ? moment(obj?.date_of_birth).format('MMM DD, YYYY') : "-- --"}</Typography>

                                                                        </TableCell>
                                                                        <TableCell className='table-cell' align='center' >
                                                                            <Typography className='fs-14 fw-5 text-gray'>{obj?.bloodType ? obj?.bloodType : "-- --"}</Typography>
                                                                        </TableCell>

                                                                    </TableRow>
                                                                )
                                                            })
                                                        }
                                                    </>
                                                }</>
                                            }

                                        </TableBody>
                                    </Table>
                                </TableContainer >
                            </Box>
                        </Container>
                    </Box>
                </Grid>
                <Grid item xs={12} sm={12} md={4} lg={4}>
                    <Box className='bg_white br-10'>
                        {
                            dashboard?.donorStatusCounts && (<AdminPieChart counts={dashboard?.donorStatusCounts} totalDonors='Total Donors' />)
                        }
                    </Box>
                </Grid>
            </Grid>
        </Box>
    )
}

export default BloodBankDashboard
