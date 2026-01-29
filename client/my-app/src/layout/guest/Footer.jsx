import React from 'react'
import { Box, Button, Container, Grid, Typography } from '@mui/material'
import { IMG_fb, IMG_git, IMG_insta, IMG_twitter } from '../../helpers/Img_Constant'
import { useNavigate } from 'react-router-dom'

const Footer = () => {
    const navigate = useNavigate()
    return (
        <>
            <Box className='footer mt-20'>
                <Container>
                    <Box className='flex_space_between find-blood'>
                        <Typography className='text-black fw-7 fs-32'>
                            Find the Blood You Need
                        </Typography>
                        <Button
                            className='text_capitalize fs-20  fw-6 btn_footer'
                            variant='contained'
                            onClick={() => navigate('/find_blood')}
                        >
                            Find Blood
                        </Button>
                    </Box>

                    <Box className='pt-5'>
                        <Grid container rowSpacing={4}>
                            <Grid item md={6} lg={6} sm={12} xs={12}>
                                <Typography className='fs-6 fw-7'>
                                    About Rareblocks
                                </Typography>
                                <Typography className='fs-14 pe-12 pt-4 text-gray'>
                                    Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nullam dictum aliquet accumsan porta lectus ridiculus in mattis. Netus sodales in volutpat ullamcorper amet adipiscing fermentum.
                                </Typography>
                                <Box className='pt-4 dflex' sx={{ gap: 5 }}>
                                    <img src={IMG_twitter} alt="" className='c-pointer' />
                                    <img src={IMG_fb} alt="" className='c-pointer' />
                                    <img src={IMG_insta} alt="" className='c-pointer' />
                                    <img src={IMG_git} alt="" className='c-pointer' />
                                </Box>
                            </Grid>
                            <Grid item md={2} lg={2} sm={4} xs={12}>
                                <Typography className='fs-6 fw-7'>
                                    Useful links
                                </Typography>
                                <Box className='pt-4'>
                                    <Typography onClick={() => navigate('/')} className='fs-14 c-pointer mb-3'>
                                        Home
                                    </Typography>

                                    <Typography onClick={() => navigate('/reg_donor')} className='fs-14 c-pointer mb-3'>
                                        Donate Blood
                                    </Typography>
                                    <Typography onClick={() => navigate('/find_blood')} className='fs-14 c-pointer mb-3'>
                                        Find Blood
                                    </Typography>
                                    <Typography onClick={() => navigate('/reg_bank')} className='fs-14 c-pointer mb-3'>
                                        Apply For Blood Bank
                                    </Typography>
                                </Box>

                            </Grid>
                            <Grid item md={2} lg={2} sm={4} xs={12}>
                                <Typography className='fs-6 fw-7'>
                                    Company
                                </Typography>
                                <Box className='pt-4'>
                                    <Typography className='fs-14 c-pointer mb-3'>
                                        Terms & Condition
                                    </Typography>
                                    <Typography className='fs-14 c-pointer mb-3'>
                                        Privacy Policy
                                    </Typography>
                                    <Typography className='fs-14 c-pointer mb-3'>
                                        Cookie Preferences
                                    </Typography>
                                </Box>
                            </Grid>

                            <Grid item md={2} lg={2} sm={4} xs={12}>
                                <Typography className='fs-6 fw-7'>
                                    Support
                                </Typography>
                                <Box className='pt-4'>
                                    <Typography onClick={() => navigate('/support')} className='fs-14 c-pointer mb-3'>
                                        Support
                                    </Typography>
                                    <Typography className='fs-14 mb-3'>
                                        +92 300 1232129
                                    </Typography>
                                    <Typography className='fs-14 mb-3'>
                                        support@gmail.com
                                    </Typography>
                                </Box>
                            </Grid>

                        </Grid>
                    </Box>
                </Container>


            </Box>
            <Box sx={{ backgroundColor: '#FAFAFB', justifyContent: 'center' }} className='text-center py-2 dflex'>
                <Typography>
                    &copy; Copyright 2024.Developed By &nbsp;
                </Typography>
                <a href='https://muhammadali012.vercel.app/' target='_blank'>

                    Muhammad Ali

                </a>
            </Box>
        </>

    )
}

export default Footer
