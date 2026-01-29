import {
    Autocomplete,
    Box,
    Button,
    CircularProgress,
    Container,
    FormControl,
    Grid,
    MenuItem,
    OutlinedInput,
    Select,
    TextField,
    Typography
} from '@mui/material'
import React, { useEffect, useState } from 'react'
import toast from 'react-hot-toast'
import 'react-phone-input-2/lib/style.css'
import api from '../../Api_interceptor/Api_interceptor'
import ListBloodBanks from '../../components/guest/ListBloodBanks'
import { IMG_heart } from '../../helpers/Img_Constant'
import Footer from '../../layout/guest/Footer'
import Navbar from '../../layout/guest/Navbar'

const ITEM_HEIGHT = 48;
const ITEM_PADDING_TOP = 8;
const MenuProps = {
    PaperProps: {
        style: {
            maxHeight: ITEM_HEIGHT * 5.5 + ITEM_PADDING_TOP,
            width: 250,
        },
    },
};

const bloods = ['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-'];


const FindBlood = () => {
    const [locations, setLocations] = useState('')
    const [availableLocations, setAvailableLocations] = useState([])
    const [bloodType, setBloodType] = useState('');
    const [errors, setErrors] = useState('');
    const [availableBanks, setAvailablebanks] = useState([])
    const [loading, setLoading] = useState(false)

    const scrollToTop = () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    };

    const getLocations = async () => {
        await api.get('/locations').then((res) => {
            setAvailableLocations(res.data.data.available_locations)
        }).catch((err) => {
            console.log(err.response.data.data)
        })
    }

    useEffect(() => { getLocations() }, [])
    const handleSearch = async () => {
        if (!locations) {
            return setErrors("Location is required");
        }
        setLoading(true)
        await api.get(`blood_banks?address=${locations}`).then((res) => {
            setAvailablebanks(res.data.data.bloodbanks)
            toast.success(res.data.data.msg)
            setLoading(false)
        }).catch((err) => {
            setLoading(false)
            toast.error(err.response.data.data.msg)

        })
    };
    return (
        <>
            <Box className='layout_guest find_blood_main'>
                <Container >
                    <Navbar />
                    <Box >
                        <Typography className='fw-7 fs-48 mb-4 text-white'>Find blood</Typography>
                    </Box>
                </Container>
            </Box>

            <Container>
                <Box className='donor_form bg_gray donor_form_patient'>

                    <Grid container columnSpacing={2} rowSpacing={3} >

                        <Grid item sm={12} xs={12} md={4} lg={4}>
                            <Typography className="fs-14 fw-6 text-dark mb-1">Select Blood</Typography>
                            <FormControl fullWidth >
                                <Select
                                    className='bg_white'
                                    fullWidth
                                    MenuProps={{
                                        disableScrollLock: true,
                                        ...MenuProps
                                    }}
                                    displayEmpty
                                    input={<OutlinedInput />}
                                    value={bloodType}
                                    onChange={(e) => setBloodType(e.target.value)}
                                    inputProps={{ 'aria-label': 'Without label' }}
                                >
                                    <MenuItem disabled value="">
                                        <>Select Blood</>
                                    </MenuItem>
                                    {bloods.map((name, i) => (
                                        <MenuItem
                                            key={i}
                                            value={name}
                                        >
                                            {name}
                                        </MenuItem>
                                    ))}
                                </Select>
                            </FormControl>
                        </Grid>

                        <Grid item sm={12} xs={12} md={4} lg={4}>
                            <Typography className="fs-14 fw-6 text-dark mb-1">Location</Typography>
                            <Autocomplete
                                disablePortal
                                id="combo-box-demo"
                                options={availableLocations.map((option) => option)}
                                renderInput={(params) => <TextField
                                    {...params}
                                    placeholder='Search Location'
                                    onChange={() => setErrors('')}
                                />}
                                value={locations}
                                onChange={(event, newValue) => { setLocations(newValue); setErrors('') }}
                            />
                            {errors && (
                                <Typography className="fs-12 pt-1 text-lightRed" color="error">{errors}</Typography>
                            )}
                        </Grid>
                        <Grid item sm={12} xs={12} md={4} lg={4} className={` ${errors ? 'align_center' : 'flex_content_end'}`}>
                            <Button
                                className='btn_standard fw-7 fs-20 text_capitalize'
                                variant='contained'
                                onClick={handleSearch}
                            >Search</Button>
                        </Grid>

                    </Grid>

                    <Box className='list_banks pt-5'>
                        <Typography className='text-redark fw-7 fs-48 text-center'>{availableBanks.length !== 0 ? 'Available Blood Banks' : 'Search For Blood Banks'}</Typography>

                        <Box className='mt-4'>
                            {
                                loading === true ? <>
                                    <Box className='text-center'>
                                        <CircularProgress />
                                    </Box>
                                </> : <>
                                    {
                                        availableBanks.map((obj, i) => {
                                            return (
                                                <ListBloodBanks key={i} obj={obj} bloodType={bloodType} />
                                            )
                                        })
                                    }
                                </>
                            }
                        </Box>
                    </Box>
                </Box>

                <Box className='available_blood'>
                    <Typography className='fs-36 fw-6 text-redark'>Available Blood</Typography>

                    <Box className='bloods'>
                        <Grid container columnSpacing={3} rowSpacing={3}>
                            {
                                bloods.map((item, i) => {
                                    return (
                                        <Grid key={i} item xs={12} sm={6} md={3} lg={3}>
                                            <Box className='single_blood' onClick={() => { setBloodType(item), scrollToTop() }}>
                                                <Typography className='fs-64 text-center font_marker name'>{item}</Typography>
                                            </Box>
                                        </Grid>
                                    )
                                })
                            }
                        </Grid>
                    </Box>
                </Box>

                <Box className='count'>
                    <Grid container>
                        <Grid item md={3} lg={3} sm={12} xs={12}>
                            <Box className='pt-100'>
                                <Typography className='fs-64 fw-7 text-center text-redark'>50k+</Typography>
                                <Typography className='fs-36 fw-7 text-center text-redark'>Donors</Typography>
                            </Box>

                            <Box className='pt-5 pb-4'>
                                <Typography className='fs-64 fw-7 text-center text-redark'>1M+</Typography>
                                <Typography className='fs-36 fw-7 text-center text-redark'>Patients</Typography>
                            </Box>
                        </Grid>
                        <Grid item md={6} lg={6} sm={12} xs={12}>
                            <Box className='text-center'>
                                <img src={IMG_heart} alt="" />
                            </Box>
                        </Grid>
                        <Grid item md={3} lg={3} sm={12} xs={12}>
                            <Box className='pt-4'>
                                <Typography className='fs-64 fw-7 text-center text-redark'>78k+</Typography>
                                <Typography className='fs-36 fw-7 text-center text-redark'>Blood Banks</Typography>
                            </Box>

                            <Box className='pt-5'>
                                <Typography className='fs-64 fw-7 text-center text-redark'>50+</Typography>
                                <Typography className='fs-36 fw-7 text-center text-redark'>Locations</Typography>
                            </Box>
                        </Grid>
                    </Grid>

                </Box>
            </Container>
            <Footer />

        </>

    )
}

export default FindBlood
