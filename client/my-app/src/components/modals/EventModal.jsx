import React from 'react'
import CloseIcon from '@mui/icons-material/Close';
import { Box, Modal, Table, TableBody, TableCell, TableRow, Typography } from '@mui/material';
import moment from 'moment';


const EventModal = (props) => {
    const { open, handleClose, event } = props;
    console.log(event)
    return (

        <Modal
            open={open}
            onClose={handleClose}
            aria-labelledby="modal-modal-title"
            aria-describedby="modal-modal-description"
            className='modalWindow'
        >
            <Box className='addBankModal bg_gray' sx={{ width: '50%', paddingBottom: '20px', border: 'none !important' }}>
                <Box className='flex_space_between'>
                    <Typography variant='h5' className='fw-7'>View Event</Typography>
                    <Typography className='c-pointer' onClick={handleClose}>
                        <CloseIcon />
                    </Typography>
                </Box>

                <Table aria-label="simple table" className='table-border pt-1'>
                    <TableBody className='table-body'>
                        {
                            event?.title && (
                                <TableRow className='table-row' >
                                    <TableCell
                                        className='table-cell text-capitalize'
                                        align='left'
                                        sx={{ border: 'none !important', padding: '11px 11px 11px 0px' }}
                                        width='30%'
                                    >
                                        <Typography className='fs-14 fw-5 text-gray '>Event Title</Typography>
                                    </TableCell>
                                    <TableCell className='table-cell text-capitalize' align='left' sx={{ border: 'none !important' }} >
                                        <Typography className='fs-16 fw-5 text-black'>{event?.title}</Typography>
                                    </TableCell>
                                </TableRow>
                            )
                        }
                        {
                            event?.event_type && (
                                <TableRow className='table-row' >
                                    <TableCell
                                        className='table-cell text-capitalize'
                                        align='left'
                                        sx={{ border: 'none !important', padding: '11px 11px 11px 0px' }}
                                        width='30%'
                                    >
                                        <Typography className='fs-14 fw-5 text-gray '>Event Type</Typography>
                                    </TableCell>
                                    <TableCell className='table-cell text-capitalize' align='left' sx={{ border: 'none !important' }} >
                                        <Typography className='fs-16 fw-5 text-black'>{event?.event_type === 'take_blood' ? 'Take Blood' : 'Donate Blood'}</Typography>
                                    </TableCell>
                                </TableRow>
                            )
                        }

                        {
                            event?.event_date && (
                                <TableRow className='table-row' >
                                    <TableCell
                                        className='table-cell text-capitalize'
                                        align='left'
                                        sx={{ border: 'none !important', padding: '11px 11px 11px 0px' }}
                                        width='30%'
                                    >
                                        <Typography className='fs-14 fw-5 text-gray '>Event Date</Typography>
                                    </TableCell>
                                    <TableCell className='table-cell text-capitalize' align='left' sx={{ border: 'none !important' }} >
                                        <Typography className='fs-16 fw-5 text-black'>{moment(event?.event_date).format('MMM DD, YYYY')}</Typography>
                                    </TableCell>
                                </TableRow>
                            )
                        }

                        {
                            event?.event_time && (
                                <TableRow className='table-row' >
                                    <TableCell
                                        className='table-cell text-capitalize'
                                        align='left'
                                        sx={{ border: 'none !important', padding: '11px 11px 11px 0px' }}
                                        width='30%'
                                    >
                                        <Typography className='fs-14 fw-5 text-gray '>Event Time</Typography>
                                    </TableCell>
                                    <TableCell className='table-cell text-capitalize' align='left' sx={{ border: 'none !important' }} >
                                        <Typography className='fs-16 fw-5 text-black'>{event?.event_time}</Typography>
                                    </TableCell>
                                </TableRow>
                            )
                        }

                        {
                            event?.donor?.name && (
                                <TableRow className='table-row' >
                                    <TableCell
                                        className='table-cell text-capitalize'
                                        align='left'
                                        sx={{ border: 'none !important', padding: '11px 11px 11px 0px' }}
                                        width='30%'
                                    >
                                        <Typography className='fs-14 fw-5 text-gray '>Donor</Typography>
                                    </TableCell>
                                    <TableCell className='table-cell text-capitalize' align='left' sx={{ border: 'none !important' }} >
                                        <Typography className='fs-16 fw-5 text-black'>{event?.donor?.name}</Typography>
                                    </TableCell>
                                </TableRow>
                            )
                        }

                        {
                            event?.donor?.first_name && (
                                <TableRow className='table-row' >
                                    <TableCell
                                        className='table-cell text-capitalize'
                                        align='left'
                                        sx={{ border: 'none !important', padding: '11px 11px 11px 0px' }}
                                        width='30%'
                                    >
                                        <Typography className='fs-14 fw-5 text-gray '>Donor</Typography>
                                    </TableCell>
                                    <TableCell className='table-cell text-capitalize' align='left' sx={{ border: 'none !important' }} >
                                        <Typography className='fs-16 fw-5 text-black'>{event?.donor?.first_name} {event?.donor?.last_name}</Typography>
                                    </TableCell>
                                </TableRow>
                            )
                        }

                        {
                            event?.patient?.first_name && (
                                <TableRow className='table-row' >
                                    <TableCell
                                        className='table-cell text-capitalize'
                                        align='left'
                                        sx={{ border: 'none !important', padding: '11px 11px 11px 0px' }}
                                        width='30%'
                                    >
                                        <Typography className='fs-14 fw-5 text-gray '>Patient</Typography>
                                    </TableCell>
                                    <TableCell className='table-cell text-capitalize' align='left' sx={{ border: 'none !important' }} >
                                        <Typography className='fs-16 fw-5 text-black'>{event?.patient?.first_name} {event?.donor?.last_name}</Typography>
                                    </TableCell>
                                </TableRow>
                            )
                        }

                        {
                            event?.patient?.name && (
                                <TableRow className='table-row' >
                                    <TableCell
                                        className='table-cell text-capitalize'
                                        align='left'
                                        sx={{ border: 'none !important', padding: '11px 11px 11px 0px' }}
                                        width='30%'
                                    >
                                        <Typography className='fs-14 fw-5 text-gray '>Patient</Typography>
                                    </TableCell>
                                    <TableCell className='table-cell text-capitalize' align='left' sx={{ border: 'none !important' }} >
                                        <Typography className='fs-16 fw-5 text-black'>{event?.patient?.name}</Typography>
                                    </TableCell>
                                </TableRow>
                            )
                        }

                        {
                            event?.patient?.phone && (
                                <TableRow className='table-row' >
                                    <TableCell
                                        className='table-cell text-capitalize'
                                        align='left'
                                        sx={{ border: 'none !important', padding: '11px 11px 11px 0px' }}
                                        width='30%'
                                    >
                                        <Typography className='fs-14 fw-5 text-gray '>Patient Phone</Typography>
                                    </TableCell>
                                    <TableCell className='table-cell text-capitalize' align='left' sx={{ border: 'none !important' }} >
                                        <Typography className='fs-16 fw-5 text-black'>{event?.patient?.phone}</Typography>
                                    </TableCell>
                                </TableRow>
                            )
                        }

                        {
                            event?.donor?.phone && (
                                <TableRow className='table-row' >
                                    <TableCell
                                        className='table-cell text-capitalize'
                                        align='left'
                                        sx={{ border: 'none !important', padding: '11px 11px 11px 0px' }}
                                        width='30%'
                                    >
                                        <Typography className='fs-14 fw-5 text-gray '>Donor Phone</Typography>
                                    </TableCell>
                                    <TableCell className='table-cell text-capitalize' align='left' sx={{ border: 'none !important' }} >
                                        <Typography className='fs-16 fw-5 text-black'>{event?.donor?.phone}</Typography>
                                    </TableCell>
                                </TableRow>
                            )
                        }

                    </TableBody>
                </Table>
            </Box>
        </Modal>

    )
}

export default EventModal
