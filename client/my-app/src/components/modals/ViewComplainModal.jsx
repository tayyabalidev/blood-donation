import React, { useEffect, useState } from 'react'
import CloseIcon from '@mui/icons-material/Close';
import { Box, Button, Modal, Popover, Table, TableBody, TableCell, TableRow, Typography } from '@mui/material';
import moment from 'moment';
import { IMG_under } from '../../helpers/Img_Constant';
import api from '../../Api_interceptor/Api_interceptor';
import Swal from 'sweetalert2';


const ViewComplainModal = (props) => {
    const { openModal, handleClose, obj, status, setData, data } = props;
    const [complainStatus, setComplainStatus] = useState(status)
    useEffect(() => {
        setComplainStatus(status)
    }, [openModal, handleClose])
    const [anchorEl, setAnchorEl] = useState(null);
    const handleClick = (event) => {
        setAnchorEl(event.currentTarget);
    };

    const handleClosePop = () => {
        setAnchorEl(null);
    };

    const open = Boolean(anchorEl);
    const id = open ? 'simple-popover' : undefined;

    const updateComplainStatus = async (status) => {
        await api.put('/admin/complain/update', {
            complain_id: obj._id,
            status,

        }).then((res) => {
            const updatedComplaint = res?.data?.data?.updatedComplaint;
            setData((prevData) =>
                prevData.map(complaint =>
                    complaint._id === updatedComplaint._id ? updatedComplaint : complaint
                )
            );
            setComplainStatus(updatedComplaint.status);
            handleClose();

            Swal.fire({
                title: "Updated Complain Status",
                text: 'Complain Status has been Updated Successfully',
                icon: "success"
            });

        }).catch((err) => {
            toast.error(err.response.data.data.msg)
        })
    }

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
                        <Typography variant='h5' className='fw-7'>View Complaint</Typography>
                        <Typography className='c-pointer' onClick={handleClose}>
                            <CloseIcon />
                        </Typography>
                    </Box>

                    <Table aria-label="simple table" className='table-border pt-1'>
                        <TableBody className='table-body'>
                            {
                                obj?.complainant_name && (
                                    <TableRow className='table-row' >
                                        <TableCell
                                            className='table-cell text-capitalize'
                                            align='left'
                                            sx={{ border: 'none !important', padding: '11px 11px 11px 0px' }}
                                            width='30%'
                                        >
                                            <Typography className='fs-14 fw-5 text-gray '>Name</Typography>
                                        </TableCell>
                                        <TableCell className='table-cell text-capitalize' align='left' sx={{ border: 'none !important' }} >
                                            <Typography className='fs-16 fw-5 text-black'>{obj?.complainant_name}</Typography>
                                        </TableCell>
                                    </TableRow>
                                )
                            }
                            {
                                obj?.complainant_email && (
                                    <TableRow className='table-row' >
                                        <TableCell
                                            className='table-cell text-capitalize'
                                            align='left'
                                            sx={{ border: 'none !important', padding: '11px 11px 11px 0px' }}
                                            width='30%'
                                        >
                                            <Typography className='fs-14 fw-5 text-gray '>Email</Typography>
                                        </TableCell>
                                        <TableCell className='table-cell text-capitalize' align='left' sx={{ border: 'none !important' }} >
                                            <Typography className='fs-16 fw-5 text-black'>{obj?.complainant_email}</Typography>
                                        </TableCell>
                                    </TableRow>
                                )
                            }
                            {
                                obj?.complainant_phone && (
                                    <TableRow className='table-row' >
                                        <TableCell
                                            className='table-cell text-capitalize'
                                            align='left'
                                            sx={{ border: 'none !important', padding: '11px 11px 11px 0px' }}
                                            width='30%'
                                        >
                                            <Typography className='fs-14 fw-5 text-gray '>Phone</Typography>
                                        </TableCell>
                                        <TableCell className='table-cell text-capitalize' align='left' sx={{ border: 'none !important' }} >
                                            <Typography className='fs-16 fw-5 text-black'>{obj?.complainant_phone}</Typography>
                                        </TableCell>
                                    </TableRow>
                                )
                            }

                            {
                                obj?.type && (
                                    <TableRow className='table-row' >
                                        <TableCell
                                            className='table-cell text-capitalize'
                                            align='left'
                                            sx={{ border: 'none !important', padding: '11px 11px 11px 0px' }}
                                            width='30%'
                                        >
                                            <Typography className='fs-14 fw-5 text-gray '>Type</Typography>
                                        </TableCell>
                                        <TableCell className='table-cell text-capitalize' align='left' sx={{ border: 'none !important' }} >
                                            <Typography className='fs-16 fw-5 text-black'>{obj?.type}</Typography>
                                        </TableCell>
                                    </TableRow>
                                )
                            }

                            {
                                obj?.message && (
                                    <TableRow className='table-row' >
                                        <TableCell
                                            className='table-cell text-capitalize'
                                            align='left'
                                            sx={{ border: 'none !important', padding: '11px 11px 11px 0px' }}
                                            width='30%'
                                        >
                                            <Typography className='fs-14 fw-5 text-gray '>Message</Typography>
                                        </TableCell>
                                        <TableCell className='table-cell text-capitalize' align='left' sx={{ border: 'none !important' }} >
                                            <Typography className='fs-14 text-black'>{obj?.message}</Typography>
                                        </TableCell>
                                    </TableRow>
                                )
                            }

                            {
                                obj?.status && (
                                    <TableRow className='table-row' >
                                        <TableCell
                                            className='table-cell text-capitalize'
                                            align='left'
                                            sx={{ border: 'none !important', padding: '11px 11px 11px 0px' }}
                                            width='30%'
                                        >
                                            <Typography className='fs-14 fw-5 text-gray '>Status</Typography>
                                        </TableCell>
                                        <TableCell className='table-cell text-capitalize' align='left' sx={{ border: 'none !important' }} >
                                            <Button
                                                aria-describedby={id} onClick={handleClick}
                                                className={`btn_standard text_capitalize fs-12  fw-6 
                                                ${complainStatus === 'resolved' ? 'approved' : complainStatus === 'pending' ? 'pending' : 'rejected'}
                                                `}>
                                                <span className='me-1'>{complainStatus}</span>
                                                <img src={IMG_under} alt="" />
                                            </Button>
                                            <Popover
                                                id={id}
                                                open={open}
                                                anchorEl={anchorEl}
                                                disableScrollLock={true}
                                                onClose={handleClosePop}
                                                anchorOrigin={{
                                                    vertical: 'bottom',
                                                    horizontal: 'left',
                                                }}
                                            >
                                                {
                                                    complainStatus !== 'unresolved' && (
                                                        <Box className='p-1 pt-2'>
                                                            <Button
                                                                onClick={() => { updateComplainStatus('unresolved'); handleClosePop(); }}
                                                                className={`standard_pop reject_pop  text_capitalize fs-14 fw-6`}>
                                                                Un Resolved
                                                            </Button>
                                                        </Box>
                                                    )
                                                }
                                                {
                                                    complainStatus !== 'pending' && (
                                                        <Box className=' p-1 pt-0 pb-2'>
                                                            <Button
                                                                onClick={() => { updateComplainStatus('pending'); handleClosePop(); }}
                                                                className=' standard_pop pending_pop text_capitalize fs-14 fw-6'>
                                                                Pending
                                                            </Button>
                                                        </Box>
                                                    )
                                                }

                                                {
                                                    complainStatus !== 'resolved' && (
                                                        <Box className=' p-1 pt-0 pb-2'>
                                                            <Button
                                                                onClick={() => { updateComplainStatus('resolved'); handleClosePop(); }}
                                                                className=' standard_pop approve_pop text_capitalize fs-14 fw-6'>
                                                                Resolved
                                                            </Button>
                                                        </Box>
                                                    )
                                                }
                                            </Popover>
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

export default ViewComplainModal
