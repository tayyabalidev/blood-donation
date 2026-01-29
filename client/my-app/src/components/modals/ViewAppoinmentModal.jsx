import React from 'react'
import CloseIcon from '@mui/icons-material/Close';
import { Box, Modal, Table, TableBody, TableCell, TableRow, Typography } from '@mui/material';
import moment from 'moment';


const ViewAppoinmentModal = (props) => {
    const { openModal, handleClose, obj } = props;
    return (
        <>
            <Modal
                open={openModal}
                onClose={handleClose}
                aria-labelledby="modal-modal-title"
                aria-describedby="modal-modal-description"
                className='modalWindow'
            >
                <Box className='addBankModal bg_gray' sx={{ width: '50%', paddingBottom: '20px' }}>
                    <Box className='flex_space_between'>
                        <Typography variant='h5' className='fw-7'>View Appoinment</Typography>
                        <Typography className='c-pointer' onClick={handleClose}>
                            <CloseIcon />
                        </Typography>
                    </Box>

                    <Table aria-label="simple table" className='table-border pt-1'>
                        <TableBody className='table-body'>
                            {
                                obj?.bank?.name && (
                                    <TableRow className='table-row' >
                                        <TableCell
                                            className='table-cell text-capitalize'
                                            align='left'
                                            sx={{ border: 'none !important', padding: '11px 11px 11px 0px' }}
                                            width='30%'
                                        >
                                            <Typography className='fs-14 fw-5 text-gray '>Blood Bank Name</Typography>
                                        </TableCell>
                                        <TableCell className='table-cell text-capitalize' align='left' sx={{ border: 'none !important' }} >
                                            <Typography className='fs-16 fw-5 text-black'>{obj?.bank?.name}</Typography>
                                        </TableCell>
                                    </TableRow>
                                )
                            }
                            {
                                obj?.bank?.email && (
                                    <TableRow className='table-row' >
                                        <TableCell
                                            className='table-cell text-capitalize'
                                            align='left'
                                            sx={{ border: 'none !important', padding: '11px 11px 11px 0px' }}
                                            width='30%'
                                        >
                                            <Typography className='fs-14 fw-5 text-gray '>Blood Bank Email</Typography>
                                        </TableCell>
                                        <TableCell className='table-cell text-capitalize' align='left' sx={{ border: 'none !important' }} >
                                            <Typography className='fs-16 fw-5 text-black'>{obj?.bank?.email}</Typography>
                                        </TableCell>
                                    </TableRow>
                                )
                            }
                            {
                                obj?.bank?.phone && (
                                    <TableRow className='table-row' >
                                        <TableCell
                                            className='table-cell text-capitalize'
                                            align='left'
                                            sx={{ border: 'none !important', padding: '11px 11px 11px 0px' }}
                                            width='30%'
                                        >
                                            <Typography className='fs-14 fw-5 text-gray '>Blood Bank Phone</Typography>
                                        </TableCell>
                                        <TableCell className='table-cell text-capitalize' align='left' sx={{ border: 'none !important' }} >
                                            <Typography className='fs-16 fw-5 text-black'>{obj?.bank?.phone}</Typography>
                                        </TableCell>
                                    </TableRow>
                                )
                            }

                            {
                                obj?.appoinment_date && (
                                    <TableRow className='table-row' >
                                        <TableCell
                                            className='table-cell text-capitalize'
                                            align='left'
                                            sx={{ border: 'none !important', padding: '11px 11px 11px 0px' }}
                                            width='30%'
                                        >
                                            <Typography className='fs-14 fw-5 text-gray '>Appoinment Date</Typography>
                                        </TableCell>
                                        <TableCell className='table-cell text-capitalize' align='left' sx={{ border: 'none !important' }} >
                                            <Typography className='fs-16 fw-5 text-black'>{moment(obj?.appoinment_date).format('MMM DD, YYYY')}</Typography>
                                        </TableCell>
                                    </TableRow>
                                )
                            }

                            {
                                obj?.appoinment_time && (
                                    <TableRow className='table-row' >
                                        <TableCell
                                            className='table-cell text-capitalize'
                                            align='left'
                                            sx={{ border: 'none !important', padding: '11px 11px 11px 0px' }}
                                            width='30%'
                                        >
                                            <Typography className='fs-14 fw-5 text-gray '>Appoinment Time</Typography>
                                        </TableCell>
                                        <TableCell className='table-cell text-capitalize' align='left' sx={{ border: 'none !important' }} >
                                            <Typography className='fs-16 fw-5 text-black'>{obj?.appoinment_time}</Typography>
                                        </TableCell>
                                    </TableRow>
                                )
                            }

                            {
                                obj?.meeting_type && (
                                    <TableRow className='table-row' >
                                        <TableCell
                                            className='table-cell text-capitalize'
                                            align='left'
                                            sx={{ border: 'none !important', padding: '11px 11px 11px 0px' }}
                                            width='30%'
                                        >
                                            <Typography className='fs-14 fw-5 text-gray '>Meeting Type</Typography>
                                        </TableCell>
                                        <TableCell className='table-cell text-capitalize' align='left' sx={{ border: 'none !important' }} >
                                            <Typography className='fs-16 fw-5 text-black'>{obj?.meeting_type}</Typography>
                                        </TableCell>
                                    </TableRow>
                                )
                            }

                            {
                                obj?.meeting_link && (
                                    <TableRow className='table-row' >
                                        <TableCell
                                            className='table-cell text-capitalize'
                                            align='left'
                                            sx={{ border: 'none !important', padding: '11px 11px 11px 0px' }}
                                            width='30%'
                                        >
                                            <Typography className='fs-14 fw-5 text-gray '>Meeting Link</Typography>
                                        </TableCell>
                                        <TableCell className='table-cell text-capitalize' align='left' sx={{ border: 'none !important' }} >
                                            <Typography className='fs-16 fw-5 text-black c-pointer'>
                                                <a href={obj?.meeting_link}
                                                    target='blank'
                                                >{obj?.meeting_link}</a>
                                            </Typography>
                                        </TableCell>
                                    </TableRow>
                                )
                            }

                            {
                                obj?.location && (
                                    <TableRow className='table-row' >
                                        <TableCell
                                            className='table-cell text-capitalize'
                                            align='left'
                                            sx={{ border: 'none !important', padding: '11px 11px 11px 0px' }}
                                            width='30%'
                                        >
                                            <Typography className='fs-14 fw-5 text-gray '>Meeting Address</Typography>
                                        </TableCell>
                                        <TableCell className='table-cell text-capitalize' align='left' sx={{ border: 'none !important' }} >
                                            <Typography className='fs-16 fw-5 text-black'>{obj?.location}</Typography>
                                        </TableCell>
                                    </TableRow>
                                )
                            }


                        </TableBody>
                    </Table>
                </Box>
            </Modal>
        </>
    )
}

export default ViewAppoinmentModal
