import {
    Box,
    Grid,
    Typography,
    Table,
    TableBody,
    TableRow,
    TableCell,
    Divider
} from '@mui/material'
import React from 'react'

const DonorPersonalDetail = ({ donorDetail }) => {
    return (
        <>
            <Box className='basic_info'>
                <Grid container columnSpacing={2.5} rowSpacing={2.5}>
                    <Grid item xs={12} sm={12} md={4} lg={4}>
                        <Box className='basic_info_left'>
                            <Divider />
                            <Typography className='fs-14 fw-5 text-gray info'>Contact Info</Typography>

                            <Typography className='fs-14 fw-5 text-gray mt-2'>Email:</Typography>
                            <Typography className='fs-16 fw-5 text-black'>{donorDetail?.email ? donorDetail?.email : '-- --'}</Typography>

                            <Typography className='fs-14 fw-5 text-gray mt-2'>Phone:</Typography>
                            <Typography className='fs-16 fw-5 text-black'>{donorDetail?.phone ? donorDetail?.phone : '-- --'}</Typography>

                            <Typography className='fs-14 fw-5 text-gray mt-2'>Location:</Typography>
                            <Typography className='fs-16 fw-5 text-black'>{donorDetail?.address ? donorDetail?.address : '-- --'}</Typography>
                        </Box>
                    </Grid>
                    <Grid item xs={12} sm={12} md={8} lg={8}>
                        <Box className='basic_info_left'>
                            <Divider />
                            <Typography className='fs-14 fw-5 text-gray info'>Other Info</Typography>
                            <Table aria-label="simple table" className='table-border pt-1'>
                                <TableBody className='table-body'>

                                    <TableRow className='table-row' >
                                        <TableCell
                                            className='table-cell text-capitalize'
                                            align='left'
                                            sx={{ border: 'none !important', padding: '11px 11px 11px 0px' }}
                                            width='30%'
                                        >
                                            <Typography className='fs-14 fw-5 text-gray '>Date of Birth:</Typography>
                                        </TableCell>
                                        <TableCell className='table-cell text-capitalize' align='left' sx={{ border: 'none !important' }} >
                                            <Typography className='fs-16 fw-5 text-black'>{donorDetail?.date_of_birth ? donorDetail?.date_of_birth : '-- --'}</Typography>
                                        </TableCell>
                                    </TableRow>

                                    <TableRow className='table-row' >
                                        <TableCell
                                            className='table-cell text-capitalize'
                                            align='left'
                                            sx={{ border: 'none !important', padding: '11px 11px 11px 0px' }}
                                            width='30%'
                                        >
                                            <Typography className='fs-14 fw-5 text-gray '>Gender:</Typography>
                                        </TableCell>
                                        <TableCell className='table-cell text-capitalize' align='left' sx={{ border: 'none !important' }} >
                                            <Typography className='fs-16 fw-5 text-black'>{donorDetail?.gender ? donorDetail?.gender : '-- --'}</Typography>
                                        </TableCell>
                                    </TableRow>


                                    <TableRow className='table-row' >
                                        <TableCell
                                            className='table-cell text-capitalize'
                                            align='left'
                                            sx={{ border: 'none !important', padding: '11px 11px 11px 0px' }}
                                            width='30%'
                                        >
                                            <Typography className='fs-14 fw-5 text-gray '>Last Donation Date:</Typography>
                                        </TableCell>
                                        <TableCell className='table-cell text-capitalize' align='left' sx={{ border: 'none !important' }} >
                                            <Typography className='fs-16 fw-5 text-black'>{donorDetail?.last_donation_date ? donorDetail?.last_donation_date : '-- --'}</Typography>
                                        </TableCell>
                                    </TableRow>


                                    <TableRow className='table-row' >
                                        <TableCell
                                            className='table-cell text-capitalize'
                                            align='left'
                                            sx={{ border: 'none !important', padding: '11px 11px 11px 0px' }}
                                            width='30%'
                                        >
                                            <Typography className='fs-14 fw-5 text-gray '>District / State:</Typography>
                                        </TableCell>
                                        <TableCell className='table-cell text-capitalize' align='left' sx={{ border: 'none !important' }} >
                                            <Typography className='fs-16 fw-5 text-black'>{donorDetail?.city ? donorDetail?.city : '-- --'}</Typography>
                                        </TableCell>
                                    </TableRow>


                                    <TableRow className='table-row' >
                                        <TableCell
                                            className='table-cell text-capitalize'
                                            align='left'
                                            sx={{ border: 'none !important', padding: '11px 11px 11px 0px' }}
                                            width='30%'
                                        >
                                            <Typography className='fs-14 fw-5 text-gray '>Blood Bank:</Typography>
                                        </TableCell>
                                        <TableCell className='table-cell text-capitalize' align='left' sx={{ border: 'none !important' }} >
                                            <Typography className='fs-16 fw-5 text-black'>{donorDetail?.bank?.name ? donorDetail?.bank?.name : '-- --'}</Typography>
                                        </TableCell>
                                    </TableRow>


                                </TableBody>
                            </Table>
                        </Box>
                    </Grid>
                </Grid>
            </Box>
        </>
    )
}

export default DonorPersonalDetail
