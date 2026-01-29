import { Box, Button, Container, Grid, Typography } from '@mui/material'
import React from 'react'
import Navbar from '../../layout/guest/Navbar'
import { IMG_Count, IMG_Importance, IMG_banner, IMG_btnArrow } from '../../helpers/Img_Constant'
import { useNavigate } from 'react-router-dom'
import Testimonials from '../../components/guest/Testimonials'
import Footer from '../../layout/guest/Footer'

const Home = () => {
    const navigate = useNavigate()
    return (
        <>
            <Box className='layout_guest'>
                <Container >
                    <Navbar />
                    <Box className="pb-10">
                        <Grid container>
                            <Grid sm={12} xs={12} md={6} lg={6} item>
                                <Box className="alignCenter  pe-10">
                                    <Typography className='font_marker text-lightRed fs-48'>Save Lives,</Typography>
                                    <Typography className='fs-48 fw-7 pe-10 line_base mb-3 text-redark'>Donate Blood Today!</Typography>
                                    <Typography variant="body" className='line_base fs-22'>Welcome to [Your Organization Name], where your generous blood donations help save countless lives. Every 2 seconds, someone in the U.S. needs blood. Join us in our mission to provide life-saving blood to those in need</Typography>
                                </Box>
                            </Grid>
                            <Grid sm={12} xs={12} md={6} lg={6} item>
                                <img src={IMG_banner} alt="" style={{ width: '100%' }} />
                            </Grid>
                        </Grid>
                    </Box>
                </Container>
            </Box>

            <Box className="years">
                <Container>
                    <Grid container>
                        <Grid sm={9} xs={12} md={9} lg={9} item>
                            <Typography className='font_marker text-white' variant='h3'>10 years of making a difference
                                in people's lives</Typography>
                            <Typography className='mt-2 short_text'>
                                For over ten years, we've been committed to saving lives through
                                the power of blood donation.
                            </Typography>
                        </Grid>
                        <Grid sm={3} xs={12} md={3} lg={3} item className='flex_content_end'>
                            <Button
                                variant='contained'
                                onClick={() => navigate('/reg_donor')}
                                className='text_capitalize btn_donate fs-20 fw-6 font_f'>
                                Donate Now
                                <span className='icon ms-2 p-1'>
                                    <img src={IMG_btnArrow} alt="" />
                                </span>
                            </Button>
                        </Grid>
                    </Grid>
                </Container>
            </Box>

            <Box className='mt-20'>
                <Container>
                    <Grid container>
                        <Grid xs={12} sm={12} md={6} lg={6}>
                            <img src={IMG_Importance} alt="" style={{ width: '100%' }} />
                        </Grid>

                        <Grid xs={12} sm={12} md={6} lg={6}>
                            <Box className='alignCenter'>
                                <Typography className='text-redark fs-48 fw-7'>Why Donate Blood?</Typography>
                                <Typography className='text-lightRed font_marker fs-24 fw-7'>Importance of Blood Donation:</Typography>
                                <Typography className='fs-18 line_base  mt-2'>Blood donation is a simple yet powerful act that has a profound impact on the lives of those in need. Every day, hospitals and medical facilities rely on donated blood to treat patients facing critical conditions. Blood is essential for a wide range of medical scenarios, including emergency surgeries, treating trauma victims from accidents, and managing chronic illnesses. Without a steady supply of donated blood, these life-saving treatments would not be possible</Typography>
                                <Typography className='fs-18 line_base mt-2'>Your donation can provide the crucial lifeline that patients depend on, making the difference between life and death. By supporting cancer patients undergoing chemotherapy and offering hope and healing through your generosity, you become a hero to those in need. Each pint of blood donated can save multiple lives, underscoring the significant impact you can make through this simple act of kindness.</Typography>
                            </Box>
                        </Grid>

                    </Grid>
                </Container>
            </Box>

            <Box className='about mt-20'>
                <Container>
                    <Grid container>
                        <Grid item xs={12} sm={12} md={6} lg={6}>
                            <Box className="alignCenter">
                                <Typography className='text-redark fs-48 fw-7'>About us</Typography>
                                <Typography className='fs-18 mt-2 line_base pe-12'>At [Your Organization Name], we are dedicated to saving lives through the power of blood donation. Founded in [Year], our mission is to ensure a safe and adequate blood supply for patients in need. With a network of committed volunteers and state-of-the-art facilities, we strive to make the donation process easy, safe, and rewarding. Every drop of blood donated helps us support hospitals and medical centers in our community, providing life-saving transfusions to those facing emergencies, surgeries, and chronic illnesses. Join us in our mission to make a difference, one donation at a time.</Typography>

                            </Box>
                        </Grid>
                        <Grid item xs={12} sm={12} md={6} lg={6}>
                            <Box className='story'>
                                <Typography className='text-redark font_marker fs-36 head'>Our Story</Typography>
                                <Typography className='fs-18 line_base text'>[Your Organization Name] began with a vision to address critical blood shortages in our region. Founded in [Year], we have grown to become a cornerstone of local healthcare, reaching milestones in blood collection and donor outreach that continue to impact lives daily.</Typography>
                            </Box>
                            <Box className='story'>
                                <Typography className='text-redark font_marker fs-36 head'>Our Story</Typography>
                                <Typography className='fs-18 line_base  text'>[Your Organization Name] began with a vision to address critical blood shortages in our region. Founded in [Year], we have grown to become a cornerstone of local healthcare, reaching milestones in blood collection and donor outreach that continue to impact lives daily.</Typography>
                            </Box>
                            <Box className='story'>
                                <Typography className='text-redark font_marker fs-36 head'>Our Story</Typography>
                                <Typography className='fs-18 line_base  text'>[Your Organization Name] began with a vision to address critical blood shortages in our region. Founded in [Year], we have grown to become a cornerstone of local healthcare, reaching milestones in blood collection and donor outreach that continue to impact lives daily.</Typography>
                            </Box>
                        </Grid>
                    </Grid>
                </Container>
            </Box>

            <Box className='process mt-20'>
                <Container>
                    <Grid className='main_box_1' container>
                        <Grid item md={6} lg={6} sm={12} xs={12}></Grid>
                        <Grid item md={6} lg={6} sm={12} xs={12}>
                            <Typography className='text-redark fs-48 fw-7'>How to Donate</Typography>
                            <Typography className='text-lightRed font_marker fs-24 fw-7'>Find a Donation Center:</Typography>
                            <Typography className='fs-18 line_base  mt-2'>Use our convenient search tool or interactive map to find a donation center near you. Simply enter your location, and you'll be provided with a list of nearby centers where you can donate blood. Each center is equipped to ensure your donation experience is safe, comfortable, and efficient.</Typography>
                        </Grid>

                        <Grid item md={6} lg={6} sm={12} xs={12}>
                            <Box className='box_2 mt-30 ms-4'>
                                <Typography className='text-lightRed font_marker fs-24 fw-7'>Schedule an Appointment:</Typography>
                                <Typography className='fs-18 line_base  mt-2'>Booking an appointment is easy with our online scheduling system. Choose a date and time that works best for you, and reserve your spot for donation. This helps us manage donor flow and ensure you receive prompt attention upon arrival.</Typography>
                            </Box>
                        </Grid>
                        <Grid item md={6} lg={6} sm={12} xs={12}></Grid>

                        <Grid item md={6} lg={6} sm={12} xs={12}></Grid>
                        <Grid item md={6} lg={6} sm={12} xs={12}>
                            <Box className='box_2 mt-30 ms-4'>
                                <Typography className='text-lightRed font_marker fs-24 fw-7'>Types of Donations:</Typography>
                                <Typography className='fs-18 line_base  mt-2'>There are different types of blood donations to suit various medical needs:</Typography>

                                <Box className='dflex mt-3 item '>
                                    <img src={IMG_Count} alt="" />
                                    <Typography className='fs-18 line_base'>
                                        <span className='text-redark fw-7 me-1'>Whole Blood Donation:</span>
                                        This is the most common type, where you donate about a pint of blood. It is used in a variety of medical treatments
                                    </Typography>
                                </Box>

                                <Box className='dflex mt-3 item'>
                                    <img src={IMG_Count} alt="" />
                                    <Typography className='fs-18 line_base'>
                                        <span className='text-redark fw-7 me-1'>Platelet Donation:</span>
                                        Platelets are crucial for cancer patients and those undergoing major surgeries. This type of donation involves extracting platelets and returning other blood components to you
                                    </Typography>
                                </Box>

                                <Box className='dflex mt-3 item'>
                                    <img src={IMG_Count} alt="" />
                                    <Typography className='fs-18 line_base'>
                                        <span className='text-redark fw-7 me-1'>Plasma Donation:</span>
                                        Plasma, the liquid part of your blood, is used to treat patients with clotting disorders and severe burns. Similar to platelet donation, plasma donation involves returning other blood components to you.
                                    </Typography>
                                </Box>

                                <Typography className='fs-18 line_base  mt-2'>By understanding these different types of donations, you can choose the one that best aligns with your willingness and ability to help those in need.</Typography>
                            </Box>
                        </Grid>
                    </Grid>
                </Container>
            </Box>
            {/* Testimonials */}

            <Testimonials />

            {/* Testimonial end */}

            <Box className="available">
                <Container>
                    <Grid container columnSpacing={9}>
                        <Grid xs={12} sm={12} md={6} lg={6} item>
                            <Box className='box_1'>
                                <Typography className='fw-7 fs-36 text-lightRed'>Current Blood Request</Typography>
                                <Box className="dflex mt-1">
                                    <img src={IMG_Count} alt="" className='me-2' />
                                    <Typography className='fs-24'>
                                        <span className='text-redark fw-5 me-2'>(B+)</span>
                                        Faisalabad, Pakistan
                                        <span className='fs-14 ms-1'>(Jun 23)</span>
                                    </Typography>
                                </Box>

                                <Box className="dflex mt-1">
                                    <img src={IMG_Count} alt="" className='me-2' />
                                    <Typography className='fs-24'>
                                        <span className='text-redark fw-5 me-2'>(B-)</span>
                                        Faisalabad, Pakistan
                                        <span className='fs-14 ms-1'>(Jun 23)</span>
                                    </Typography>
                                </Box>

                                <Box className="dflex mt-1">
                                    <img src={IMG_Count} alt="" className='me-2' />
                                    <Typography className='fs-24'>
                                        <span className='text-redark fw-5 me-2'>(A+)</span>
                                        Faisalabad, Pakistan
                                        <span className='fs-14 ms-1'>(Jun 23)</span>
                                    </Typography>
                                </Box>

                                <Box className="dflex mt-1">
                                    <img src={IMG_Count} alt="" className='me-2' />
                                    <Typography className='fs-24'>
                                        <span className='text-redark fw-5 me-2'>(A-)</span>
                                        Faisalabad, Pakistan
                                        <span className='fs-14 ms-1'>(Jun 23)</span>
                                    </Typography>
                                </Box>

                                <Box className="dflex mt-1">
                                    <img src={IMG_Count} alt="" className='me-2' />
                                    <Typography className='fs-24'>
                                        <span className='text-redark fw-5 me-2'>(AB+)</span>
                                        Faisalabad, Pakistan
                                        <span className='fs-14 ms-1'>(Jun 23)</span>
                                    </Typography>
                                </Box>

                                <Box className="dflex mt-1">
                                    <img src={IMG_Count} alt="" className='me-2' />
                                    <Typography className='fs-24'>
                                        <span className='text-redark fw-5 me-2'>(AB-)</span>
                                        Faisalabad, Pakistan
                                        <span className='fs-14 ms-1'>(Jun 23)</span>
                                    </Typography>
                                </Box>

                                <Box className="dflex mt-1">
                                    <img src={IMG_Count} alt="" className='me-2' />
                                    <Typography className='fs-24'>
                                        <span className='text-redark fw-5 me-2'>(O+)</span>
                                        Faisalabad, Pakistan
                                        <span className='fs-14 ms-1'>(Jun 23)</span>
                                    </Typography>
                                </Box>

                                <Box className="dflex mt-1">
                                    <img src={IMG_Count} alt="" className='me-2' />
                                    <Typography className='fs-24'>
                                        <span className='text-redark fw-5 me-2'>(O-)</span>
                                        Faisalabad, Pakistan
                                        <span className='fs-14 ms-1'>(Jun 23)</span>
                                    </Typography>
                                </Box>

                            </Box>
                        </Grid>

                        <Grid xs={12} sm={12} md={6} lg={6} item>
                            <Box className='box_2'>
                                <Typography className='fw-7 fs-36 text-lightRed'>Blood Bank Locations</Typography>
                                <Box className="dflex mt-1">
                                    <img src={IMG_Count} alt="" className='me-2' />
                                    <Typography className='fs-24 text-redark'>
                                        Rabwah Chinab Nagar District ...
                                    </Typography>
                                </Box>
                                <Box className="dflex mt-1">
                                    <img src={IMG_Count} alt="" className='me-2' />
                                    <Typography className='fs-24 text-redark'>
                                        Sargodha Road, Faisalabad
                                    </Typography>
                                </Box>
                                <Box className="dflex mt-1">
                                    <img src={IMG_Count} alt="" className='me-2' />
                                    <Typography className='fs-24 text-redark'>
                                        Narwala Road, Kithic Sadat Ma...
                                    </Typography>
                                </Box>
                                <Box className="dflex mt-1">
                                    <img src={IMG_Count} alt="" className='me-2' />
                                    <Typography className='fs-24 text-redark'>
                                        Gulistan Colony Sheikhupura ...
                                    </Typography>
                                </Box>
                                <Box className="dflex mt-1">
                                    <img src={IMG_Count} alt="" className='me-2' />
                                    <Typography className='fs-24 text-redark'>
                                        27/1 Civil Lines Gujranwala
                                    </Typography>
                                </Box>
                                <Box className="dflex mt-1">
                                    <img src={IMG_Count} alt="" className='me-2' />
                                    <Typography className='fs-24 text-redark'>
                                        27/1 Civil Lines Gujranwala
                                    </Typography>
                                </Box>
                                <Box className="dflex mt-1">
                                    <img src={IMG_Count} alt="" className='me-2' />
                                    <Typography className='fs-24 text-redark'>
                                        Chaudhary Hospital Satellite To...
                                    </Typography>
                                </Box>
                                <Box className="dflex mt-1">
                                    <img src={IMG_Count} alt="" className='me-2' />
                                    <Typography className='fs-24 text-redark'>
                                        Maqsood Hospital Mandibahaudin To...
                                    </Typography>
                                </Box>
                            </Box>
                        </Grid>
                    </Grid>
                </Container>
            </Box>

            {/* Apply for bank registration */}
            <Container>
                <Box className='dflex mt-20 apply'>
                    <Box>
                        <Typography className='fs-48 fw-7 text-white'>
                            Blood Bank? Register Now...
                        </Typography>
                        <Typography className='fs-18 text-white mt-3'>Join our mission to save lives by registering your blood bank with [Your Organization Name]. Gain access to a network that connects donors with those in need, ensuring a steady and reliable blood supply. Apply today and become a vital link in life-saving care.</Typography>
                    </Box>
                    <Box className='btn_box'>
                        <Button className='text_capitalize btn_apply fw-6' variant='contained' onClick={() => navigate('/reg_bank')}>Apply</Button>
                    </Box>
                </Box>
            </Container>

            <Footer />
        </>

    )
}

export default Home
