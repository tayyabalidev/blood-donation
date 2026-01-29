import {
    Box,
    Button,
    CircularProgress,
    Grid,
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
import React, { useEffect, useState } from 'react';
import { IMG_filter, IMG_Searchicon, IMG_sortby } from '../../../helpers/Img_Constant';
import AdminBloodBankMenu from './AdminBloodBankMenu';
import { useNavigate } from 'react-router-dom';
import api from '../../../Api_interceptor/Api_interceptor';
import toast from 'react-hot-toast';
import AddBankModal from '../../modals/AddBankModal';

const AdminBloodBankTable = () => {
    const navigate = useNavigate()

    const [bloodBanks, setBloodBanks] = useState([])
    const [loading, setLoading] = useState(false)
    const [query, setQuery] = useState({
        totalPage: null,
        page: 1,
        search: '',
        activation: '',
        status: ''
    });

    //  Get all blood banks
    const getBloodBanks = async (page, search, ignore_pagination) => {
        setLoading(true)
        await api.get(`/admin/bloodbanks?page=${page}&search=${search}&ignore_pagination=${ignore_pagination}&status=${query.status}`).then((res) => {
            const response = res.data.data;
            setBloodBanks(response.bloodbanks)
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
        getBloodBanks(query.page, query.search, 0)
    }, [])


    //  Handle Search
    const handleSearch = (e) => {
        if (query.search === '') {
            getBloodBanks(1, '', 0)
        }
        setQuery((prevQuery) => ({
            ...prevQuery,
            search: e.target.value
        }))
        getBloodBanks(query.page, query.search, 1)
    }

    // Hanle page change
    const handleChangePage = (e, newPage) => {
        setQuery((prevQuery) => ({
            ...prevQuery,
            page: newPage
        }))
        getBloodBanks(newPage, query.search, 0)
    }

    const [openModal, setOpenModal] = useState(false);
    const handleOpen = () => setOpenModal(true);
    const handleClose = () => setOpenModal(false);

    return (
        <>
            <Box className='standard_table'>
                <Grid container className='mb-2'>
                    <Grid item sm={12} xs={12} md={10.6} lg={10.6}>
                        <Typography className='fw-6 fs-24'>All Blood Banks</Typography>
                    </Grid>
                    <Grid item sm={12} xs={12} md={1.4} lg={1.4} >
                        <Button
                            onClick={handleOpen}
                            className='btn_standard text_capitalize fs-14 fw-6 ps-3 pe-3'
                        >Add New</Button>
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

                    {/* <Box className='dflex' sx={{ gap: 2, width: '21%' }}>
                        <Button className='btn_filter text_capitalize fs-12 text-gray ps-3 pe-3'>
                            <img src={IMG_filter} alt='filter' className='me-1' />
                            Filters</Button>
                        <Button className='btn_filter text_capitalize fs-12 text-gray ps-3 pe-3'>
                            <img src={IMG_sortby} alt='filter' className='me-1' />
                            Sort by</Button>
                    </Box> */}
                </Box>

                <Box className='single_table'>
                    <TableContainer className='table'>
                        <Table aria-label="simple table" className='table-border'>
                            <TableHead className='table-head'>
                                <TableRow className='table-row'>
                                    <TableCell className='table-cell fs-14 fw-6' align='left' >Blood Bank</TableCell>
                                    <TableCell className='table-cell fs-14 fw-6' align='left' >Contact</TableCell>
                                    <TableCell className='table-cell fs-14 fw-6' align='left'>Owner</TableCell>
                                    <TableCell className='table-cell fs-14 fw-6' align='center'>Status</TableCell>
                                    <TableCell className='table-cell fs-14 fw-6' align='center'>Action</TableCell>
                                </TableRow>
                            </TableHead>
                            <TableBody className='table-body'>
                                {
                                    loading ? <>
                                        <TableRow>
                                            <TableCell colSpan={12} align="center">
                                                <CircularProgress />
                                            </TableCell>
                                        </TableRow>
                                    </> : <>
                                        {
                                            bloodBanks.length === 0 ? <>
                                                <TableCell colSpan={12} align="center">
                                                    No Blood Bank / Hospital Registered
                                                </TableCell>
                                            </> : <>
                                                {
                                                    bloodBanks.map((obj, i) => {
                                                        return (
                                                            <TableRow className='table-row' key={i}>
                                                                <TableCell className='table-cell text-capitalize c-pointer' align='left' onClick={() => navigate(`/admin/blood-bank-details/${obj?._id}`)} >
                                                                    <Typography className='fs-14 fw-5 text-gray'>{obj?.name ? obj?.name : '-- --'}</Typography>
                                                                    <Typography className='fs-12 text-gray'>{obj?.address ? obj?.address : '-- --'}</Typography>
                                                                </TableCell>
                                                                <TableCell className='table-cell' align='left'>

                                                                    <Typography className='fs-14 fw-5 text-gray'>{obj?.phone ? obj?.phone : '-- --'}</Typography>
                                                                    <Typography className='fs-12 text-gray'>{obj?.email ? obj?.email : '-- --'}</Typography>
                                                                </TableCell>
                                                                <TableCell className='table-cell text-capitalize c-pointer' align='left' >
                                                                    <Typography className='fs-14 fw-5 text-gray'>{obj?.bank_owner ? obj?.bank_owner : '-- --'}</Typography>
                                                                    <Typography className='fs-12 text-gray'>{obj?.bank_owner_email ? obj?.bank_owner_email : '-- --'}</Typography>
                                                                </TableCell>

                                                                <TableCell className='table-cell fs-10' align='center'>
                                                                    <Box className={`
                                                                    text_capitalize
                                                                        ${obj?.status === 'approved' ? 'approved'
                                                                            : obj?.status === 'requested' ? 'requested'
                                                                                : obj?.status === 'pending' ? 'pending' : obj?.status === 'rejected' ? 'rejected' : ''}
                                                                        fw-6`}>
                                                                        {obj?.status ? obj?.status : '-- --'}
                                                                    </Box>

                                                                </TableCell>
                                                                <TableCell className='table-cell' align='center'>
                                                                    <AdminBloodBankMenu
                                                                        obj={obj}
                                                                        bloodbanks={bloodBanks}
                                                                        setBloodBanks={setBloodBanks}
                                                                    />
                                                                </TableCell>
                                                            </TableRow>
                                                        )
                                                    })
                                                }
                                            </>
                                        }
                                    </>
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
            <AddBankModal
                openModal={openModal}
                handleClose={handleClose}
                bloodBanks={bloodBanks}
                setBloodBanks={setBloodBanks}
            />
        </>
    )
}

export default AdminBloodBankTable
