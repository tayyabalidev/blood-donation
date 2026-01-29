import { Box, CircularProgress, Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Typography } from '@mui/material'
import React, { useEffect, useState } from 'react'
import PatientHistoryMenu from './PatientHistoryMenu'
import api from '../../../Api_interceptor/Api_interceptor'
import { useNavigate } from 'react-router-dom'
import moment from 'moment'

const PatientHistoryTable = ({ patientDetail }) => {
    const navigate = useNavigate()

    const [history, setHistory] = useState([])
    const [loading, setLoading] = useState(false)

    const payload = {
        "patient_email": patientDetail?.email
    }
    console.log(payload)
    const getPatientHistory = async () => {
        setLoading(true)
        await api.post('/bloodbank/patient_history', payload).then((res) => {
            setHistory(res?.data?.data?.patient_history)
            setLoading(false)
        }).catch((err) => {
            console.log(err.response.data.data.msg)
        })
    }

    useEffect(() => {
        getPatientHistory()
    }, [])
    return (
        <>
            <Box className='all_donors mt-2' >
                <Box className='mt-3 donors_count'>
                    <TableContainer className='table'>
                        <Table aria-label="simple table" className='table-border'>
                            <TableHead className='table-head'>
                                <TableRow className='table-row'>
                                    <TableCell className='table-cell fs-14 fw-6' align='left' >Name</TableCell>
                                    <TableCell className='table-cell fs-14 fw-6' align='left' >Blood Bank</TableCell>
                                    <TableCell className='table-cell fs-14 fw-6' align='left' >Contact</TableCell>
                                    <TableCell className='table-cell fs-14 fw-6' align='center'>Gender / DOB</TableCell>
                                    <TableCell className='table-cell fs-14 fw-6' align='center'>Status</TableCell>
                                    <TableCell className='table-cell fs-14 fw-6' align='center'>Last Donation </TableCell>
                                    <TableCell className='table-cell fs-14 fw-6' align='center'>Action</TableCell>
                                </TableRow>
                            </TableHead>
                            <TableBody className='table-body'>
                                {loading ? (
                                    <TableRow>
                                        <TableCell colSpan={12} align="center">
                                            <CircularProgress />
                                        </TableCell>
                                    </TableRow>
                                ) : history.length === 0 ? (
                                    <TableRow>
                                        <TableCell colSpan={12} align="center">
                                            No Patient Blood  History
                                        </TableCell>
                                    </TableRow>
                                ) : history.map((obj, i) => {
                                    return (
                                        <TableRow className='table-row' key={1}>
                                            <TableCell className='table-cell text-capitalize c-pointer' align='left' onClick={() => navigate('/admin/donor-details')}>
                                                <Typography className='fs-14 fw-5 text-gray'>{
                                                    obj?.name ? obj?.name : obj?.first_name || obj?.last_name ? <>{obj?.first_name} {obj?.last_name}</> : '-- --'
                                                }</Typography>
                                                <Typography className='fs-12 text-gray'>{obj?.address ? obj?.address : '-- --'}</Typography>
                                            </TableCell>
                                            <TableCell className='table-cell text-capitalize c-pointer' align='left' onClick={() => navigate(`/admin/blood-bank-details/${obj?.bank?._id}`)}>
                                                <Typography className='fs-14 fw-5 text-gray'>{obj?.bank?.name ? obj?.bank?.name : '-- --'}</Typography>
                                                <Typography className='fs-12 text-gray'>{obj?.bank?.address ? obj?.bank?.address : '-- --'}</Typography>
                                            </TableCell>
                                            <TableCell className='table-cell' align='left'>

                                                <Typography className='fs-14 fw-5 text-gray'>{obj?.phone ? obj?.phone : '-- --'}</Typography>
                                                <Typography className='fs-12 text-gray'>{obj?.email ? obj?.email : '-- --'}</Typography>
                                            </TableCell>
                                            <TableCell className='table-cell' align='center' >
                                                <Typography className='fs-14 fw-5 text-gray'>{obj?.gender ? obj?.gender : '-- --'}</Typography>
                                                <Typography className='fs-12 text-gray'>{obj?.date_of_birth ? moment(obj?.date_of_birth).format('MMM DD, YYYY') : '-- --'}</Typography>

                                            </TableCell>
                                            <TableCell className='table-cell fs-10 p-0' align='center'>
                                                <Box className={`${obj?.status === 'requested' ? 'requested' : obj?.status === 'pending' ? 'pending' : obj?.status === 'approved' ? 'approved' : obj?.status === 'rejected' ? 'rejected' : ''}
                                                                     fw-6`}>
                                                    {obj?.status ? obj?.status : '-- --'}
                                                </Box>

                                            </TableCell>
                                            <TableCell className='table-cell' align='center' >
                                                <Typography className='fs-12 text-gray'>{obj?.last_donation_date ? moment(obj?.last_donation_date).format('MMM DD, YYYY') : '-- --'}</Typography>

                                            </TableCell>
                                            <TableCell className='table-cell' align='center'>
                                                <PatientHistoryMenu
                                                    patients={history}
                                                    setPatients={setHistory}
                                                    obj={obj}
                                                />
                                            </TableCell>
                                        </TableRow>
                                    )
                                })}




                            </TableBody>
                        </Table>
                    </TableContainer >
                </Box>

            </Box>
        </>
    )
}

export default PatientHistoryTable
