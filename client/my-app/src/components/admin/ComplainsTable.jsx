import {
    Box,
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
    Tooltip,
    Typography
} from '@mui/material';
import React, { useState } from 'react';
import { IMG_Searchicon } from '../../helpers/Img_Constant';
import DeleteIcon from '@mui/icons-material/Delete';
import RemoveRedEyeIcon from '@mui/icons-material/RemoveRedEye';
import ViewComplainModal from '../modals/ViewComplainModal';
import Swal from 'sweetalert2';
import api from '../../Api_interceptor/Api_interceptor';
import QuestionAnswerIcon from '@mui/icons-material/QuestionAnswer';
import ResponseComplain from '../modals/ResponseComplain';

const ComplainsTable = (props) => {
    const { title, data, loading, handleSearch, query, handleChangePage, setData } = props
    console.log(data)
    const [passedObj, setPassedObj] = useState(null)
    const [openModal, setOpenModal] = useState(false);
    const handleOpen = () => setOpenModal(true);
    const handleClose = () => setOpenModal(false);

    const [openResponse, setOpenResponse] = useState(false);
    const handleOpenResponse = () => setOpenResponse(true);
    const handleCloseResponse = () => setOpenResponse(false);

    const deleteComplain = async (id) => {
        console.log(id)
        Swal.fire({
            title: "Are you sure?",
            text: "You won't be able to revert this!",
            icon: "warning",
            showCancelButton: true,
            confirmButtonColor: "#3085d6",
            cancelButtonColor: "#d33",
            confirmButtonText: "Yes, delete it!"
        }).then(async (result) => {
            if (result.isConfirmed) {
                await api.delete(`/admin/complain/${id}`).then((res) => {
                    if (res.status === 200) {
                        const filteredData = data.filter((item, i) => item._id !== id)
                        setData(filteredData)
                        Swal.fire({
                            title: "Deleted!",
                            text: "Complaint has been deleted.",
                            icon: "success"
                        });
                    }

                }).catch((err) => {
                    toast.error(err.response.data.data.msg)
                })
            }
        });

    }


    return (
        <>
            <Box className='standard_table'>
                <Grid container className='mb-2'>
                    <Grid item sm={12} xs={12} md={12} lg={12}>
                        <Typography className='fw-6 fs-24'>{title}</Typography>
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
                                    <TableCell className='table-cell fs-14 fw-6' align='left' >Name</TableCell>
                                    <TableCell className='table-cell fs-14 fw-6' align='left' >Contact</TableCell>
                                    <TableCell className='table-cell fs-14 fw-6' align='left'>Type</TableCell>
                                    <TableCell className='table-cell fs-14 fw-6' align='left'>Message</TableCell>
                                    <TableCell className='table-cell fs-14 fw-6' align='center'>Status</TableCell>
                                    <TableCell className='table-cell fs-14 fw-6' align='center'>Action</TableCell>
                                </TableRow>
                            </TableHead>
                            <TableBody className='table-body'>
                                {
                                    loading ? <>
                                        <TableCell colSpan={12} align="center">
                                            <CircularProgress />
                                        </TableCell>
                                    </> : <>{
                                        data?.length === 0 ? <>
                                            <TableCell colSpan={12} align="center">
                                                No Complain
                                            </TableCell>
                                        </> : <>{
                                            data?.map((obj, i) => {
                                                return (
                                                    <>
                                                        <TableRow className='table-row' key={i}>
                                                            <TableCell className='table-cell text-capitalize c-pointer' align='left'
                                                                onClick={() => { setPassedObj(obj); handleOpen() }}
                                                            >
                                                                <Typography className='fs-14 fw-5 text-gray'>{obj?.complainant_name ? obj?.complainant_name : "-- --"}</Typography>
                                                                <Typography className='fs-12 text-gray'>{obj?.complainant_email ? obj?.complainant_email : "-- --"}</Typography>
                                                            </TableCell>
                                                            <TableCell className='table-cell' align='left'>

                                                                <Typography className='fs-14 fw-5 text-gray'>{obj?.complainant_phone ? obj?.complainant_phone : "-- --"}</Typography>

                                                            </TableCell>
                                                            <TableCell className='table-cell text-capitalize ' align='left' >
                                                                <Typography className='fs-14 fw-5 text-gray'>{obj?.type ? obj?.type : "-- --"}</Typography>

                                                            </TableCell>

                                                            <TableCell className='table-cell text-capitalize c-pointer' align='left' >
                                                                <Tooltip title={obj?.message}>
                                                                    <Typography className='fs-14 fw-5 text-gray'>{obj?.message ? `${obj?.message.slice(0, 15)}...` : "-- --"}</Typography>
                                                                </Tooltip>
                                                            </TableCell>

                                                            <TableCell className='table-cell fs-10' align='center'>
                                                                <Box className={`
                                                                    text_capitalize
                                                                        ${obj?.status === 'resolved' ? 'approved'
                                                                        : obj?.status === 'unresolved' ? 'rejected'
                                                                            : obj?.status === 'pending' ? 'pending' : ''}
                                                                        fw-6`}>
                                                                    {obj?.status ? obj?.status : '-- --'}
                                                                </Box>


                                                            </TableCell>
                                                            <TableCell className='table-cell' align='center'>
                                                                <Tooltip title='View'>
                                                                    <RemoveRedEyeIcon className='me-1 c-pointer icon'
                                                                        onClick={() => { setPassedObj(obj); handleOpen() }}
                                                                    />
                                                                </Tooltip>
                                                                <Tooltip title='Delete'>
                                                                    <DeleteIcon
                                                                        onClick={() => deleteComplain(obj._id)}
                                                                        className='c-pointer icon me-1' />
                                                                </Tooltip>

                                                                <Tooltip title='Response?'>
                                                                    <QuestionAnswerIcon className='c-pointer icon'
                                                                        onClick={() => { setPassedObj(obj); handleOpenResponse() }}
                                                                    />
                                                                </Tooltip>

                                                            </TableCell>


                                                        </TableRow>


                                                    </>
                                                )
                                            })
                                        }</>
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
                        <Pagination
                            count={query.totalPage} page={query.page} onChange={handleChangePage} shape="rounded"
                        />
                    )
                }
            </Box>
            {
                passedObj !== null && (
                    <>
                        <ViewComplainModal
                            openModal={openModal}
                            handleClose={handleClose}
                            obj={passedObj}
                            status={passedObj?.status}
                            setData={setData}
                            data={data}
                        />
                        <ResponseComplain
                            openModal={openResponse}
                            handleCloseModal={handleCloseResponse}
                            obj={passedObj}
                        />
                    </>
                )
            }

        </>
    )
}

export default ComplainsTable
