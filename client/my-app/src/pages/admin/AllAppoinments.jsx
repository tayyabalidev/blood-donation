import {
    Box,
    CircularProgress,
    Grid,
    Menu,
    MenuItem,
    Pagination,
    Table,
    TableBody,
    TableCell,
    TableContainer,
    TableHead,
    TableRow,
    TextField,
    Typography
} from '@mui/material';
import React, { useState, useEffect } from 'react';
import { IMG_Dropdownicon, IMG_Searchicon } from '../../helpers/Img_Constant';
import { useNavigate } from 'react-router-dom';
import api from '../../Api_interceptor/Api_interceptor';
import moment from 'moment';
import AppoinmentMenu from './AppoinmentMenu';

const AllAppoinments = () => {
    const navigate = useNavigate()



    const [appoinments, setAppoinments] = useState([])
    const [loading, setLoading] = useState(false)
    const [query, setQuery] = useState({
        totalPage: null,
        page: 1,
        search: ''
    });

    //  Get all blood banks
    const getAppoinments = async (page, search, ignore_pagination) => {
        setLoading(true)
        await api.get(`/admin/appoinments?page=${page}&search=${search}`).then((res) => {
            const response = res.data.data;
            setAppoinments(response.appointments)
            setQuery((prevQuery) => ({
                ...prevQuery,
                totalPage: response.totalPages
            }))
            setLoading(false)
        }).catch((err) => {
            toast.error(err.response.msg)
            setLoading(false)
        })
    }
    useEffect(() => {
        getAppoinments(query.page, query.search)
    }, [])


    //  Handle Search
    const handleSearch = (e) => {
        if (query.search === '') {
            getAppoinments(1, '')
        }
        setQuery((prevQuery) => ({
            ...prevQuery,
            search: e.target.value
        }))
        getAppoinments(query.page, query.search)
    }

    // Hanle page change
    const handleChangePage = (e, newPage) => {
        setQuery((prevQuery) => ({
            ...prevQuery,
            page: newPage
        }))
        getAppoinments(newPage, query.search)
    }



    return (
        <>
            <Box className='standard_table'>
                <Grid container className='mb-2'>
                    <Grid item sm={12} xs={12} md={9} lg={9}>
                        <Typography className='fw-6 fs-24'>All Appoinments</Typography>
                    </Grid>
                    <Grid item sm={12} xs={12} md={3} lg={3} >
                    </Grid>

                </Grid>

                <Box className='flex_space_between search_panel'>
                    <Box className="landing-searchbar" >
                        <TextField
                            className="landing-searchfiled"
                            placeholder='Search'
                            size='small'
                            value={query.search}
                            onChange={(event) => handleSearch(event)}
                        />
                        <Box className="landing-dollarImg" >
                            <img src={IMG_Searchicon} alt="price" />
                        </Box>
                    </Box>
                </Box>

                <Box className='single_table'>
                    <TableContainer className='table'>
                        <Table aria-label="simple table" className='table-border'>
                            <TableHead className='table-head'>
                                <TableRow className='table-row'>
                                    <TableCell className='table-cell fs-14 fw-6' align='left' >Blood Bank</TableCell>
                                    <TableCell className='table-cell fs-14 fw-6' align='left' >Contact</TableCell>
                                    <TableCell className='table-cell fs-14 fw-6' align='center'>Appoinment Date</TableCell>
                                    <TableCell className='table-cell fs-14 fw-6' align='center'>Appoinment Time</TableCell>
                                    <TableCell className='table-cell fs-14 fw-6' align='center'>Status</TableCell>
                                    <TableCell className='table-cell fs-14 fw-6' align='center'>Action</TableCell>
                                </TableRow>
                            </TableHead>
                            <TableBody className='table-body'>
                                {
                                    loading ? <> <TableCell colSpan={12} align="center">
                                        <CircularProgress />
                                    </TableCell></> : <>{
                                        appoinments.length === 0 ? <>
                                            <TableCell colSpan={4} align="center">
                                                No Appoinments
                                            </TableCell>
                                        </> : <>
                                            {
                                                appoinments.map((obj, i) => {
                                                    return (
                                                        <TableRow className='table-row' key={i}>
                                                            <TableCell className='table-cell text-capitalize c-pointer' align='left' onClick={() => navigate(`/admin/blood-bank-details/${obj?.bank?._id}`)} >
                                                                <Typography className='fs-14 fw-5 text-gray'>{obj?.bank?.name ? obj?.bank?.name : "-- --"}</Typography>
                                                                <Typography className='fs-12 text-gray'>{obj?.bank?.address ? obj?.bank?.address : "-- --"}</Typography>
                                                            </TableCell>
                                                            <TableCell className='table-cell' align='left'>

                                                                <Typography className='fs-14 fw-5 text-gray'>{obj?.bank?.phone ? obj?.bank?.phone : "-- --"}</Typography>
                                                                <Typography className='fs-12 text-gray'>{obj?.bank?.email ? obj?.bank?.email : "-- --"}</Typography>
                                                            </TableCell>
                                                            <TableCell className='table-cell' align='center' >
                                                                <Typography className='fs-14 fw-5 text-gray'>{obj?.appoinment_date ? moment(obj?.appoinment_date).format('MMM DD, YYYY') : "-- --"}</Typography>
                                                            </TableCell>
                                                            <TableCell className='table-cell' align='center' >
                                                                <Typography className='fs-14 fw-5 text-gray'>{obj?.appoinment_time ? obj?.appoinment_time : "-- --"}</Typography>
                                                            </TableCell>

                                                            <TableCell className='table-cell fs-10' align='center'>
                                                                <Box className={`text_capitalize ${obj?.bank?.status ? obj?.bank?.status : ''}  fw-6`}>
                                                                    {obj?.bank?.status ? obj?.bank?.status : "-- --"}
                                                                </Box>

                                                            </TableCell>
                                                            <TableCell className='table-cell' align='center'>
                                                                <AppoinmentMenu obj={obj} setAppoinments={setAppoinments} appoinments={appoinments} />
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


            </Box>
            <Box className='flex_end mt-2'>
                {
                    query.totalPage !== 1 && (
                        <Pagination count={query.totalPage} page={query.page} onChange={handleChangePage} shape="rounded" />
                    )
                }
            </Box>
        </>
    )
}

export default AllAppoinments
