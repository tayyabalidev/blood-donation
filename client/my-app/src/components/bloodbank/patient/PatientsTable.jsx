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
} from '@mui/material'
import React, { useEffect, useState } from 'react'
import { IMG_filter, IMG_Searchicon, IMG_sortby } from '../../../helpers/Img_Constant'
import api from '../../../Api_interceptor/Api_interceptor'
import PatientMenu from './PatientMenu'
import { useNavigate } from 'react-router-dom'
import moment from 'moment'
import AddPatientModal from '../../modals/AddPatientModal'

const PatientsTable = ({ statusRequest }) => {

    const navigate = useNavigate()

    const [loading, setLoading] = useState(false)
    const [totalPage, setTotalPage] = useState(1)
    const [patients, setPatients] = useState([])
    const [search, setSearch] = useState('')
    const [status, setStatus] = useState(statusRequest ? statusRequest : '')
    const [page, setPage] = useState(1)


    const getPatients = async (page, search) => {
        setLoading(true)
        await api.get(`/bloodbank/patients?page=${page}&search=${search}&status=${status}`).then((res) => {
            setTotalPage(res?.data?.data?.totalPages)
            setPatients(res?.data?.data?.patients)
            setLoading(false)
        }).catch((err) => {
            console.log(err.response.data.data)
            setLoading(false)
        })
    }
    useEffect(() => {

        getPatients(1, '')
    }, [])

    const handleSearch = (e) => {
        setSearch(e.target.value)
        getPatients(page, search)
    }

    // Hanle page change
    const handleChangePage = (e, newPage) => {
        setPage(newPage)
        getPatients(newPage, search)
    }
    useEffect(() => {
        if (search === '') {
            getPatients(1, '')
        }
    }, [search])

    const [openModal, setOpenModal] = useState(false);
    const handleOpen = () => setOpenModal(true);
    const handleClose = () => setOpenModal(false);

    return (
        <>
            <AddPatientModal
                openModal={openModal}
                handleClose={handleClose}
                patients={patients}
                setPatients={setPatients}
                isBloodBankDetail={JSON.parse(localStorage.getItem('user_details'))}
            />
            <Box className='standard_table'>
                <Grid container className='mb-2'>
                    <Grid item sm={12} xs={12} md={10.6} lg={10.6}>
                        <Typography className='fw-6 fs-24'>All Patients</Typography>
                    </Grid>
                    <Grid item sm={12} xs={12} md={1.4} lg={1.4} >
                        <Button
                            onClick={handleOpen}
                            className='btn_standard text_capitalize fs-14 fw-6 ps-3 pe-3'>Add New</Button>
                    </Grid>

                </Grid>

                <Box className='flex_space_between search_panel'>
                    <Box className="landing-searchbar" >
                        <TextField
                            className="landing-searchfiled"
                            placeholder='Search'
                            size='small'
                            value={search}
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
                                    <TableCell className='table-cell fs-14 fw-6' align='left' >Bank</TableCell>
                                    <TableCell className='table-cell fs-14 fw-6' align='left' >Contact</TableCell>
                                    <TableCell className='table-cell fs-14 fw-6' align='center'>Gender / DOB </TableCell>
                                    <TableCell className='table-cell fs-14 fw-6 ps-0' align='center'>Blood Group</TableCell>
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
                                    </> : <>{
                                        patients.length === 0 ? <>
                                            <TableCell colSpan={12} align="center">
                                                No Patient For this bank
                                            </TableCell>
                                        </> : <>
                                            {
                                                patients.map((obj, i) => {
                                                    return (
                                                        <TableRow className='table-row' key={i}>
                                                            <TableCell className='table-cell text-capitalize c-pointer' align='left' onClick={() => navigate(`/blood-bank/patient-details/${obj?._id}`)} >
                                                                <Typography className='fs-14 fw-5 text-gray'>
                                                                    {
                                                                        obj?.name ? obj.name : obj?.first_name ? <>{obj?.first_name} {obj?.last_name}</> : '-- --'
                                                                    }
                                                                </Typography>
                                                                <Typography className='fs-12 text-gray'>{obj?.address ? obj?.address : "-- --"}</Typography>
                                                            </TableCell>
                                                            <TableCell className='table-cell text-capitalize c-pointer' align='left' onClick={() => navigate(`/admin/blood-bank-details/${obj?.bank?._id}`)}>
                                                                <Typography className='fs-14 fw-5 text-gray'>{obj?.bank?.name ? obj?.bank?.name : '-- --'}</Typography>
                                                                <Typography className='fs-12 text-gray'>{obj?.bank?.address ? obj?.bank?.address : '-- --'}</Typography>
                                                            </TableCell>
                                                            <TableCell className='table-cell' align='left'>

                                                                <Typography className='fs-14 fw-5 text-gray'>{obj?.phone ? obj?.phone : "-- --"}</Typography>
                                                                <Typography className='fs-12 text-gray'>{obj?.email ? obj?.email : "-- --"}</Typography>
                                                            </TableCell>
                                                            <TableCell className='table-cell' align='center' >
                                                                <Typography className='fs-14 fw-5 text-gray'>{obj?.gender ? obj?.gender : "-- --"}</Typography>
                                                                <Typography className='fs-12 text-gray'>{obj?.date_of_birth ? moment(obj?.date_of_birth).format('MMM DD, YYYY') : "-- --"}</Typography>

                                                            </TableCell>
                                                            <TableCell className='table-cell' align='center' >
                                                                <Typography className='fs-14 fw-5 text-gray'>{obj?.bloodType ? obj?.bloodType : "-- --"}</Typography>
                                                            </TableCell>

                                                            <TableCell className='table-cell fs-10 p-0' align='center'>

                                                                <Box className={`
                                                                text_capitalize
                                                                    ${obj?.status === 'requested' ? 'requested' : obj?.status === 'pending' ? 'pending' : obj?.status === 'approved' ? 'approved' : obj?.status === 'rejected' ? 'rejected' : ''}
                                                                     fw-6`}>
                                                                    {obj?.status ? obj?.status : "-- --"}
                                                                </Box>

                                                            </TableCell>
                                                            <TableCell className='table-cell' align='center'>
                                                                <PatientMenu
                                                                    patients={patients}
                                                                    setPatients={setPatients}
                                                                    obj={obj}
                                                                />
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
                    totalPage !== 1 && <Pagination count={totalPage} page={page} onChange={handleChangePage} shape="rounded" />
                }
            </Box>


        </>
    )
}

export default PatientsTable
