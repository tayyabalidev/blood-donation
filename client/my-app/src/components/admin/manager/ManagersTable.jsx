import React, { useState, useEffect } from 'react'
import {
    Box,
    Button,
    Grid,
    TextField,
    Typography,
    Menu,
    MenuItem,
    Table,
    TableBody,
    TableCell,
    TableContainer,
    TableHead,
    TableRow,
    Pagination,
    CircularProgress
} from '@mui/material'
import { IMG_Dropdownicon, IMG_filter, IMG_Searchicon, IMG_sortby } from '../../../helpers/Img_Constant'
import ManagerMenu from './ManagerMenu';
import api from '../../../Api_interceptor/Api_interceptor';
import toast from 'react-hot-toast';
import AddManager from '../../modals/AddManager';

const ManagersTable = () => {

    const [managers, setManagers] = useState([])
    const [loading, setLoading] = useState(false)
    const [query, setQuery] = useState({
        totalPage: null,
        page: 1,
        search: '',
        gender: '',
        manager_status: ''
    });

    //  Get all blood banks
    const getManagers = async (page, search) => {
        setLoading(true)
        await api.get(`/admin/managers?page=${page}&search=${search}`).then((res) => {
            const response = res.data.data;
            setManagers(response.managers)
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
        getManagers(query.page, query.search)
    }, [])


    //  Handle Search
    const handleSearch = (e) => {
        if (query.search === '') {
            getManagers(1, '')
        }
        setQuery((prevQuery) => ({
            ...prevQuery,
            search: e.target.value
        }))
        getManagers(query.page, query.search)
    }

    // Hanle page change
    const handleChangePage = (e, newPage) => {
        setQuery((prevQuery) => ({
            ...prevQuery,
            page: newPage
        }))
        getManagers(newPage, query.search)
    }

    const [openModal, setOpenModal] = useState(false)
    const handleOpenModal = () => setOpenModal(true)
    const handleCloseModal = () => setOpenModal(false)

    return (
        <>
            <Box className='standard_table'>
                <Grid container className='mb-2'>
                    <Grid item sm={12} xs={12} md={10.6} lg={10.6}>
                        <Typography className='fw-6 fs-24'>All Managers</Typography>
                    </Grid>
                    <Grid item sm={12} xs={12} md={1.4} lg={1.4} >
                        <Button
                            onClick={handleOpenModal}
                            className='btn_standard text_capitalize fs-14 fw-6 ps-3 pe-3'>Add New</Button>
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
                                    <TableCell className='table-cell fs-14 fw-6' align='left' >Name</TableCell>
                                    <TableCell className='table-cell fs-14 fw-6' align='left' >Contact</TableCell>
                                    <TableCell className='table-cell fs-14 fw-6' align='center'>Gender</TableCell>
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
                                            managers.length === 0 ? <>
                                                <TableCell colSpan={4} align="center">
                                                    No manager hire
                                                </TableCell>
                                            </> : <>
                                                {
                                                    managers.map((obj, i) => {
                                                        return (
                                                            <TableRow className='table-row' key={i}>
                                                                <TableCell className='table-cell text-capitalize c-pointer' align='left' >
                                                                    <Typography className='fs-14 fw-5 text-gray'>{obj?.name ? obj?.name : '-- --'}</Typography>
                                                                    <Typography className='fs-12 text-gray'>{obj?.address ? obj?.address : '-- --'}</Typography>
                                                                </TableCell>
                                                                <TableCell className='table-cell' align='left'>

                                                                    <Typography className='fs-14 fw-5 text-gray'>{obj?.phone ? obj?.phone : '-- --'}</Typography>
                                                                    <Typography className='fs-12 text-gray'>{obj?.email ? obj?.email : '-- --'}</Typography>
                                                                </TableCell>

                                                                <TableCell className='table-cell' align='center'>

                                                                    <Typography className='fs-14 fw-5 text-gray'>{obj?.gender ? obj?.gender : '-- --'}</Typography>
                                                                </TableCell>
                                                                <TableCell className='table-cell fs-10' align='center' >
                                                                    <Box className={`
                                                                    text_capitalize
                                                                    ${obj?.manager_status === 'active' ? 'approved' : obj?.manager_status === 'in_active' ? 'rejected' : ''}
                                                                        fw-6`}>
                                                                        {obj?.manager_status === 'active' ? 'Active' : obj?.manager_status === 'in_active' ? 'In Active' : '-- --'}
                                                                    </Box>
                                                                </TableCell>
                                                                <TableCell className='table-cell' align='center'>
                                                                    <ManagerMenu
                                                                        managers={managers}
                                                                        setManagers={setManagers}
                                                                        obj={obj}
                                                                        getManagers={getManagers}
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
            <AddManager
                openModal={openModal}
                handleCloseModal={handleCloseModal}
                managers={managers}
                setManagers={setManagers}

            />
        </>
    )
}

export default ManagersTable
