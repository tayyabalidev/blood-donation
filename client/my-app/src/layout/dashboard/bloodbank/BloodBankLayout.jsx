import { Box, Container, Divider, Grid, TextField, Typography } from '@mui/material'
import React, { useEffect } from 'react'
import { Outlet, useNavigate } from 'react-router-dom'
import BloodBankSidebar from '../../../components/layout/BloodBankSidebar'
import { IMG_Searchicon } from '../../../helpers/Img_Constant'
const BloodBankLayout = ({ bloodbankUpdate }) => {
    const navigate = useNavigate();

    useEffect(() => {
        const type = JSON.parse(localStorage.getItem('user_details'))

        if (type?.role === 'admin') {
            navigate('/admin/dashboard')
        } else if (type?.role === 'manager') {
            navigate('/admin/dashboard')
        } else if (type?.role === 'bloodbank') {
            navigate('/blood-bank/dashboard')
        } else {
            navigate('/')
        }
    }, []);
    return (
        <Box className='dflex'>
            {/* Sidebar */}
            <BloodBankSidebar bloodbankUpdate={bloodbankUpdate} />
            <Box className='admin_main'>
                <Container>
                    <Box className='pt-3 pb-2'>
                        <Grid container>
                            <Grid sm={12} xs={12} md={6} lg={6} className='dflex' sx={{ alignItems: 'center' }}>
                                <Typography className='fs-24 fw-6 text-gray'>Blood Banks</Typography>
                            </Grid>
                            <Grid sm={12} xs={12} md={6} lg={6} >
                                <Box className="landing-searchbar">
                                    <TextField
                                        className="landing-searchfiled"
                                        placeholder='Search'
                                        size='small'
                                    // onChange={(event) => handleSearchJob(event)}
                                    // onKeyDown={(e) => {
                                    //     if (e.key === "Enter" && searchValue) {
                                    //         searchJob()
                                    //     }
                                    // }}
                                    />
                                    <Box className="landing-dollarImg" >
                                        <img src={IMG_Searchicon} alt="price" />
                                    </Box>
                                </Box>
                            </Grid>
                        </Grid>
                    </Box>
                    <Divider className='mb-2' />
                    <Outlet />
                </Container>
            </Box>
        </Box>
    )
}

export default BloodBankLayout
