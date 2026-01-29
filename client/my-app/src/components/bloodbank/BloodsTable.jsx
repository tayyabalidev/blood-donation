import {
    Box,
    CircularProgress,
    Table,
    TableBody,
    TableCell,
    TableContainer,
    TableHead,
    TableRow,
    Typography
} from '@mui/material'
import moment from 'moment'
import React from 'react'
import BloodsMenu from './BloodsMenu'
import { useNavigate } from 'react-router-dom'

const BloodsTable = ({ bloods, isAdmin, setBloods, loading }) => {
    const navigate = useNavigate()



    return (
        <>
            <Box className='single_table'>
                <TableContainer className='table'>
                    <Table aria-label="simple table" className='table-border'>
                        <TableHead className='table-head'>
                            <TableRow className='table-row'>
                                <TableCell className='table-cell fs-14 fw-6' align='left' >Donor Name</TableCell>
                                <TableCell className='table-cell fs-14 fw-6' align='left' >Bank</TableCell>
                                <TableCell className='table-cell fs-14 fw-6' align='left' >Contact</TableCell>
                                <TableCell className='table-cell fs-14 fw-6' align='center'>Donation Date </TableCell>
                                <TableCell className='table-cell fs-14 fw-6 ps-0' align='center'>Blood Group</TableCell>
                                <TableCell className='table-cell fs-14 fw-6' align='center'>Status</TableCell>
                                {
                                    isAdmin === false && (<TableCell className='table-cell fs-14 fw-6' align='center'>Action</TableCell>)
                                }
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
                                    bloods.length === 0 ? <>
                                        <TableCell colSpan={12} align="center">
                                            No Blood For this bank
                                        </TableCell>
                                    </> : <>
                                        {
                                            bloods.map((obj, i) => {
                                                return (
                                                    <TableRow className='table-row' key={i}>
                                                        <TableCell className='table-cell text-capitalize c-pointer' align='left'
                                                            onClick={() => navigate(isAdmin ? `/admin/donor-details/${obj?.donor?._id}` : `/blood-bank/donor-details/${obj?.donor?._id}`)}
                                                        >
                                                            <Typography className='fs-14 fw-5 text-gray'>
                                                                {
                                                                    obj?.donor?.name ? obj.donor?.name : obj?.donor?.first_name ? <>{obj?.donor?.first_name} {obj?.donor?.last_name}</> : '-- --'
                                                                }
                                                            </Typography>
                                                            <Typography className='fs-12 text-gray'>{obj?.donor?.address ? obj?.donor?.address : "-- --"}</Typography>
                                                        </TableCell>
                                                        <TableCell className='table-cell text-capitalize c-pointer' align='left' onClick={() => navigate(`/admin/blood-bank-details/${obj?.bank?._id}`)}>
                                                            <Typography className='fs-14 fw-5 text-gray'>{obj?.bloodbank?.name ? obj?.bloodbank?.name : '-- --'}</Typography>
                                                            <Typography className='fs-12 text-gray'>{obj?.bloodbank?.address ? obj?.bloodbank?.address : '-- --'}</Typography>
                                                        </TableCell>
                                                        <TableCell className='table-cell' align='left'>

                                                            <Typography className='fs-14 fw-5 text-gray'>{obj?.donor?.phone ? obj?.donor?.phone : "-- --"}</Typography>
                                                            <Typography className='fs-12 text-gray'>{obj?.donor?.email ? obj?.donor?.email : "-- --"}</Typography>
                                                        </TableCell>
                                                        <TableCell className='table-cell' align='center' >
                                                            <Typography className='fs-12 text-gray'>{obj?.donationDate ? moment(obj?.donationDate).format('MMM DD, YYYY') : "-- --"}</Typography>

                                                        </TableCell>
                                                        <TableCell className='table-cell' align='center' >
                                                            <Typography className='fs-14 fw-5 text-gray'>{obj?.bloodType ? obj?.bloodType : "-- --"}</Typography>
                                                        </TableCell>

                                                        <TableCell className='table-cell fs-10 p-0' align='center'>

                                                            <Box className={`
                                                            text_capitalize
                                                                    ${obj?.status === 'available' ? 'approved' : obj?.status === 'used' ? 'rejected' : ''}
                                                                     fw-6`}>
                                                                {obj?.status ? obj?.status : "-- --"}
                                                            </Box>

                                                        </TableCell>
                                                        {
                                                            isAdmin === false && (
                                                                <TableCell className='table-cell' align='center'>
                                                                    <BloodsMenu
                                                                        obj={obj}
                                                                        setBloods={setBloods}
                                                                        bloods={bloods}
                                                                    />
                                                                </TableCell>
                                                            )
                                                        }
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


        </>
    )
}

export default BloodsTable
