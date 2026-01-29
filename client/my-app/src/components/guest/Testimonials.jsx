import { Box, Container, Grid, Typography } from '@mui/material'
import React from 'react'
import ArrowBackIosIcon from "@mui/icons-material/ArrowBackIos";
import NavigateNextIcon from "@mui/icons-material/NavigateNext";
import Slider from "react-slick";
import "slick-carousel/slick/slick-theme.css";
import "slick-carousel/slick/slick.css";
import { IMG_Avatar, IMG_Count } from '../../helpers/Img_Constant';

const Testimonials = () => {

    const data = [
        {
            "desc": "As someone who was once a recipient of donated blood, I know firsthand how crucial blood donations are.Now, as a regular donor, I feel like I'm paying it forwa...",
            "name": "John Doe",
            "role": "Developer"
        },

        {
            "desc": "As someone who was once a recipient of donated blood, I know firsthand how crucial blood donations are.Now, as a regular donor, I feel like I'm paying it forwa...",
            "name": "John Doe",
            "role": "Developer"
        },

        {
            "desc": "As someone who was once a recipient of donated blood, I know firsthand how crucial blood donations are.Now, as a regular donor, I feel like I'm paying it forwa...",
            "name": "John Doe",
            "role": "Developer"
        },

    ]



    const settings = {
        className: "center",
        centerMode: true,
        centerPadding: '50px',
        slidesToShow: 3,
        dots: false,
        infinite: true,
        speed: 5000, // Increase the speed for a smoother transition
        slidesToScroll: 1, // Keep it at 1 to avoid sudden jumps
        autoplay: true,
        autoplaySpeed: 0, // Set to 0 for continuous movement
        cssEase: "linear", // Use linear easing for a smooth flow
        responsive: [
            {
                breakpoint: 768,
                settings: {
                    arrows: false,
                    centerMode: true,
                    centerPadding: '40px',
                    slidesToShow: 1,
                    speed: 5000,
                    autoplaySpeed: 0,
                    cssEase: "linear",
                }
            },
            {
                breakpoint: 480,
                settings: {
                    arrows: false,
                    centerMode: true,
                    centerPadding: '40px',
                    slidesToShow: 1,
                    speed: 5000,
                    autoplaySpeed: 0,
                    cssEase: "linear",
                }
            }
        ]
    };


    return (
        <Box className='testimonial mt-20'>
            <Container>

                <Slider {...settings}>

                    {data && data.map((data, i) => (
                        <Grid container columnSpacing={2} key={i} >
                            <Grid key={i} item md={11}>
                                <Box className='main-box'>
                                    {data.desc}
                                </Box>
                                <Box className='user'>
                                    <img src={IMG_Avatar} alt="" />
                                    <Box>
                                        <Typography className='fs-18 fw-7 text-white' >{data.name} </Typography>
                                        <Typography className='fs-16 text-white mt-0 role' >{data.role} </Typography>
                                    </Box>
                                </Box>
                            </Grid>
                        </Grid>
                    ))}
                </Slider>
            </Container>

        </Box >
    )
}

export default Testimonials
