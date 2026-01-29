import { Box, Grid, Typography, Divider } from '@mui/material'
import React, { useEffect } from 'react'
import { IMG_a_neg, IMG_a_pos, IMG_ab_neg, IMG_ab_pos, IMG_arrow_down, IMG_arrow_up, IMG_b_neg, IMG_b_pos, IMG_bank_pic, IMG_delete, IMG_o_neg, IMG_o_pos, IMG_under } from '../../../helpers/Img_Constant'
import AdminBankDetailChart from '../../Graps/AdminBankDetailChart'

const AdminBloodBankDashboard = ({ bloodCounts, getBloodBankDetails, monthlyDonors, monthlyPatient }) => {
    useEffect(() => {
        getBloodBankDetails()
    }, [])
    return (
        <>
            <Box className='dashboard_bank'>
                <Grid container columnSpacing={2} rowSpacing={2}>


                    <Grid item xs={12} sm={4} md={3} lg={3} >
                        <Box className='item dflex'>
                            <img src={IMG_a_pos} alt="" />
                            <Box className='count'>
                                <Typography className='fs-36 fw-7 text-redark'>{bloodCounts?.a_positive} <span className='fs-10 text-gray'>{bloodCounts?.a_positive === 0 && '(no available)'}</span> </Typography>
                                <Typography className='text-right'>
                                    <span className='fs-12 fw-6 text-redark text-right red'>
                                        1.3%
                                    </span>
                                    <img src={IMG_arrow_down} alt="" />
                                </Typography>
                            </Box>
                        </Box>
                    </Grid>

                    <Grid item xs={12} sm={4} md={3} lg={3} >
                        <Box className='item dflex'>
                            <img src={IMG_b_pos} alt="" />
                            <Box className='count'>
                                <Typography className='fs-36 fw-7 text-redark'>{bloodCounts?.b_positive} <span className='fs-10 text-gray'>{bloodCounts?.b_positive === 0 && '(no available)'}</span> </Typography>
                                <Typography className='text-right'>
                                    <span className='fs-12 fw-6 text-redark text-right green'>
                                        1.3%
                                    </span>
                                    <img src={IMG_arrow_up} alt="" />
                                </Typography>
                            </Box>
                        </Box>
                    </Grid>

                    <Grid item xs={12} sm={4} md={3} lg={3} >
                        <Box className='item dflex'>
                            <img src={IMG_ab_pos} alt="" />
                            <Box className='count'>
                                <Typography className='fs-36 fw-7 text-redark'>{bloodCounts?.ab_positive} <span className='fs-10 text-gray'>{bloodCounts?.ab_positive === 0 && '(no available)'}</span> </Typography>
                                <Typography className='text-right'>
                                    <span className='fs-12 fw-6 text-redark text-right red'>
                                        1.3%
                                    </span>
                                    <img src={IMG_arrow_down} alt="" />
                                </Typography>
                            </Box>
                        </Box>
                    </Grid>

                    <Grid item xs={12} sm={4} md={3} lg={3} >
                        <Box className='item dflex'>
                            <img src={IMG_o_pos} alt="" />
                            <Box className='count'>
                                <Typography className='fs-36 fw-7 text-redark'>{bloodCounts?.o_positive} <span className='fs-10 text-gray'>{bloodCounts?.o_positive === 0 && '(no available)'}</span> </Typography>
                                <Typography className='text-right'>
                                    <span className='fs-12 fw-6 text-redark text-right green'>
                                        1.3%
                                    </span>
                                    <img src={IMG_arrow_up} alt="" />
                                </Typography>
                            </Box>
                        </Box>
                    </Grid>

                    <Grid item xs={12} sm={4} md={3} lg={3} >
                        <Box className='item dflex'>
                            <img src={IMG_a_neg} alt="" />
                            <Box className='count'>
                                <Typography className='fs-36 fw-7 text-redark'>{bloodCounts?.a_negative} <span className='fs-10 text-gray'>{bloodCounts?.a_negative === 0 && '(no available)'}</span> </Typography>
                                <Typography className='text-right'>
                                    <span className='fs-12 fw-6 text-redark text-right red'>
                                        1.3%
                                    </span>
                                    <img src={IMG_arrow_down} alt="" />
                                </Typography>
                            </Box>
                        </Box>
                    </Grid>

                    <Grid item xs={12} sm={4} md={3} lg={3} >
                        <Box className='item dflex'>
                            <img src={IMG_b_neg} alt="" />
                            <Box className='count'>
                                <Typography className='fs-36 fw-7 text-redark'>{bloodCounts?.b_negative} <span className='fs-10 text-gray'>{bloodCounts?.b_negative === 0 && '(no available)'}</span> </Typography>
                                <Typography className='text-right'>
                                    <span className='fs-12 fw-6 text-redark text-right green'>
                                        1.3%
                                    </span>
                                    <img src={IMG_arrow_up} alt="" />
                                </Typography>
                            </Box>
                        </Box>
                    </Grid>

                    <Grid item xs={12} sm={4} md={3} lg={3} >
                        <Box className='item dflex'>
                            <img src={IMG_ab_neg} alt="" />
                            <Box className='count'>
                                <Typography className='fs-36 fw-7 text-redark'>{bloodCounts?.ab_negative} <span className='fs-10 text-gray'>{bloodCounts?.ab_negative === 0 && '(no available)'}</span> </Typography>
                                <Typography className='text-right'>
                                    <span className='fs-12 fw-6 text-redark text-right red'>
                                        1.3%
                                    </span>
                                    <img src={IMG_arrow_down} alt="" />
                                </Typography>
                            </Box>
                        </Box>
                    </Grid>

                    <Grid item xs={12} sm={4} md={3} lg={3} >
                        <Box className='item dflex'>
                            <img src={IMG_o_neg} alt="" />
                            <Box className='count'>
                                <Typography className='fs-36 fw-7 text-redark'>{bloodCounts?.o_negative} <span className='fs-10 text-gray'>{bloodCounts?.o_negative === 0 && '(no available)'}</span> </Typography>
                                <Typography className='text-right'>
                                    <span className='fs-12 fw-6 text-redark text-right green'>
                                        1.3%
                                    </span>
                                    <img src={IMG_arrow_up} alt="" />
                                </Typography>
                            </Box>
                        </Box>
                    </Grid>


                </Grid>

                <Divider />
                <AdminBankDetailChart
                    monthlyDonors={monthlyDonors}
                    monthlyPatient={monthlyPatient}
                />
            </Box>
        </>
    )
}

export default AdminBloodBankDashboard
