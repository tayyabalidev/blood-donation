import { Box, Grid, Divider, Typography, TableRow, TableCell, Table, TableBody } from '@mui/material'
import React, { useEffect } from 'react'
import moment from 'moment'

const AdminBloodBankBasicInfo = ({ basic_info, getBloodBankDetails }) => {
    useEffect(() => {
        getBloodBankDetails()
    }, [])

    return (
        <>
            <Box className='basic_info'>
                <Grid container columnSpacing={2.5} rowSpacing={2.5}>
                    <Grid item xs={12} sm={12} md={4} lg={4}>
                        <Box className='basic_info_left'>
                            <Divider />
                            <Typography className='fs-14 fw-5 text-gray info'>Contact Info</Typography>

                            <Typography className='fs-14 fw-5 text-gray mt-2'>Email:</Typography>
                            <Typography className='fs-16 fw-5 text-black'>{basic_info?.email ? basic_info?.email : "-- --"}</Typography>

                            <Typography className='fs-14 fw-5 text-gray mt-2'>Phone:</Typography>
                            <Typography className='fs-16 fw-5 text-black'>{basic_info?.phone ? basic_info?.phone : "-- --"}</Typography>

                            <Typography className='fs-14 fw-5 text-gray mt-2'>Location:</Typography>
                            <Typography className='fs-16 fw-5 text-black'>{basic_info?.address ? basic_info?.address : "-- --"}</Typography>

                            <Typography className='fs-14 fw-5 text-gray mt-2'>Website:</Typography>
                            <Typography className='fs-16 fw-5 text-black c-pointer'>{basic_info?.website ? basic_info?.website : "-- --"}</Typography>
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
                                            <Typography className='fs-14 fw-5 text-gray '>Ownership:</Typography>
                                        </TableCell>
                                        <TableCell className='table-cell text-capitalize' align='left' sx={{ border: 'none !important' }} >
                                            <Typography className='fs-16 fw-5 text-black'>{basic_info?.ownership ? basic_info?.ownership : "-- --"}</Typography>
                                        </TableCell>
                                    </TableRow>

                                    <TableRow className='table-row' >
                                        <TableCell
                                            className='table-cell text-capitalize'
                                            align='left'
                                            sx={{ border: 'none !important', padding: '11px 11px 11px 0px' }}
                                            width='30%'
                                        >
                                            <Typography className='fs-14 fw-5 text-gray '>Licende Number:</Typography>
                                        </TableCell>
                                        <TableCell className='table-cell text-capitalize' align='left' sx={{ border: 'none !important' }} >
                                            <Typography className='fs-16 fw-5 text-black'>{basic_info?.license_no ? basic_info?.license_no : "-- --"}</Typography>
                                        </TableCell>
                                    </TableRow>

                                    <TableRow className='table-row' >
                                        <TableCell
                                            className='table-cell text-capitalize'
                                            align='left'
                                            sx={{ border: 'none !important', padding: '11px 11px 11px 0px' }}
                                            width='30%'
                                        >
                                            <Typography className='fs-14 fw-5 text-gray '>License  Date:</Typography>
                                        </TableCell>
                                        <TableCell className='table-cell text-capitalize' align='left' sx={{ border: 'none !important' }} >
                                            <Typography className='fs-16 fw-5 text-black'>{basic_info?.license_date ? moment(basic_info?.license_date).format('MMM DD, YYYY') : "-- --"}</Typography>
                                        </TableCell>
                                    </TableRow>

                                    <TableRow className='table-row' >
                                        <TableCell
                                            className='table-cell text-capitalize'
                                            align='left'
                                            sx={{ border: 'none !important', padding: '11px 11px 11px 0px' }}
                                            width='30%'
                                        >
                                            <Typography className='fs-14 fw-5 text-gray '>Validity of License:</Typography>
                                        </TableCell>
                                        <TableCell className='table-cell text-capitalize' align='left' sx={{ border: 'none !important' }} >
                                            <Typography className='fs-16 fw-5 text-black'>{basic_info?.license_validity ? moment(basic_info?.license_validity).format('MMM DD, YYYY') : "-- --"}</Typography>
                                        </TableCell>
                                    </TableRow>

                                    <TableRow className='table-row' >
                                        <TableCell
                                            className='table-cell text-capitalize'
                                            align='left'
                                            sx={{ border: 'none !important', padding: '11px 11px 11px 0px' }}
                                            width='30%'
                                        >
                                            <Typography className='fs-14 fw-5 text-gray '>Blood Bank Status</Typography>
                                        </TableCell>
                                        <TableCell className='table-cell text-capitalize' align='left' sx={{ border: 'none !important' }} >
                                            <Typography className='fs-16 fw-5 text-black'>{basic_info?.bank_status ? basic_info?.bank_status : "-- --"}</Typography>
                                        </TableCell>
                                    </TableRow>

                                    <TableRow className='table-row' >
                                        <TableCell
                                            className='table-cell text-capitalize'
                                            align='left'
                                            sx={{ border: 'none !important', padding: '11px 11px 11px 0px' }}
                                            width='30%'
                                        >
                                            <Typography className='fs-14 fw-5 text-gray '>Blood Bank Owner Email:</Typography>
                                        </TableCell>
                                        <TableCell className='table-cell text-capitalize' align='left' sx={{ border: 'none !important' }} >
                                            <Typography className='fs-16 fw-5 text-black'>{basic_info?.bank_owner_email ? basic_info?.bank_owner_email : "-- --"}</Typography>
                                        </TableCell>
                                    </TableRow>

                                    <TableRow className='table-row' >
                                        <TableCell
                                            className='table-cell text-capitalize'
                                            align='left'
                                            sx={{ border: 'none !important', padding: '11px 11px 11px 0px' }}
                                            width='30%'
                                        >
                                            <Typography className='fs-14 fw-5 text-gray '>Blood Bank Owner Phone:</Typography>
                                        </TableCell>
                                        <TableCell className='table-cell text-capitalize' align='left' sx={{ border: 'none !important' }} >
                                            <Typography className='fs-16 fw-5 text-black'>{basic_info?.bank_owner_phone ? basic_info?.bank_owner_phone : "-- --"}</Typography>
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

export default AdminBloodBankBasicInfo
