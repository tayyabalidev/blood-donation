import { Box, Grid, Typography } from '@mui/material'
import React, { useEffect, useState } from 'react'
import { IMG_arrow_down, IMG_arrow_up } from '../../../helpers/Img_Constant'
import AdminBloodBankDonorsTable from './AdminBloodBankDonorsTable'
import { useParams } from 'react-router-dom'
import api from '../../../Api_interceptor/Api_interceptor'

const AdminBloodBankDonors = ({ isBloodBankDetail }) => {
    const { bloodbank_id } = useParams()
    const [count, setCount] = useState()
    const [loading, setLoading] = useState(false)
    const [totalPage, setTotalPage] = useState(1)
    const [donors, setDonors] = useState([])


    const getBloodBankDonors = async (page, search) => {
        setLoading(true)
        await api.get(`/admin/bloodbank/${bloodbank_id}/donors?page=${page}&search=${search}`).then((res) => {
            setCount(res?.data?.data)
            setTotalPage(res?.data?.data?.totalPages)
            setDonors(res?.data?.data?.bloodbank_donors)
            setLoading(false)
        }).catch((err) => {
            console.log(err.response.data.data)
            setLoading(false)
        })
    }
    useEffect(() => {
        getBloodBankDonors(1, '')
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
                                    <Typography className='fs-36 fw-7 text-redark'>
                                        {count?.requestedDonors ? count?.requestedDonors : 0}
                                    </Typography>
                                    <Typography className='fs-16 text-gray'>Requested Donors</Typography>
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
                                    <Typography className='fs-36 fw-7 text-redark'>{count?.approvedDonors ? count?.approvedDonors : 0}</Typography>
                                    <Typography className='fs-16 text-gray'>Approved Donors</Typography>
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
                                    <Typography className='fs-36 fw-7 text-redark'>{count?.rejectDonors ? count?.rejectDonors : 0}</Typography>
                                    <Typography className='fs-16 text-gray'>Rejected Donors</Typography>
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
                                    <Typography className='fs-36 fw-7 text-redark'>{count?.pendingDonors ? count?.pendingDonors : 0}</Typography>
                                    <Typography className='fs-16 text-gray'>Pending Donors</Typography>
                                </Box>

                            </Box>
                        </Grid>
                    </Grid>

                </Box>
                <Box className='mt-3'>
                    <AdminBloodBankDonorsTable
                        isBloodBankDetail={isBloodBankDetail}
                        getBloodBankDonors={getBloodBankDonors}
                        donors={donors}
                        loading={loading}
                        setLoading={setLoading}
                        setDonors={setDonors}
                        totalPage={totalPage}
                    />
                </Box>

            </Box>
        </>
    )
}

export default AdminBloodBankDonors
