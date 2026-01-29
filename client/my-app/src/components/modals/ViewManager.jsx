import React, { useState } from 'react'
import CloseIcon from '@mui/icons-material/Close';
import { Box, Button, Modal, Table, TableBody, TableCell, TableRow, Typography } from '@mui/material';
import moment from 'moment';
import InActivateManager from './InActivateManager';
import api from '../../Api_interceptor/Api_interceptor';
import Swal from 'sweetalert2';
import toast from 'react-hot-toast';


const ViewManager = (props) => {
    const { openModal, handleClose, obj, getManagers } = props;
    const [managerStatus, setManagerStatus] = useState(obj?.manager_status)

    const [openInActivate, setInActivate] = useState(false)
    const handleOpenModal = () => setInActivate(true)
    const handleCloseModal = () => setInActivate(false)

    const activateManager = async () => {
        handleClose();
        Swal.fire({
            title: "Are you sure?",
            text: "Don you really want to activate the manager",
            icon: "warning",
            showCancelButton: true,
            confirmButtonColor: "#3085d6",
            cancelButtonColor: "#d33",
            confirmButtonText: "Yes,activate it!"
        }).then(async (result) => {
            if (result.isConfirmed) {
                await api.post(`/admin/active_manager`, {
                    manager_id: obj?._id,
                    email: obj?.email
                }).then((res) => {
                    getManagers(1, '')
                    Swal.fire({
                        title: "Activate!",
                        text: "Manager has been Activate.",
                        icon: "success"
                    });
                }).catch((err) => {
                    toast.error(err.response.data.data.msg)
                })
            }
        });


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
                        <Typography variant='h5' className='fw-7'>View Manager</Typography>
                        <Typography className='c-pointer' onClick={handleClose}>
                            <CloseIcon />
                        </Typography>
                    </Box>

                    <Table aria-label="simple table" className='table-border pt-1'>
                        <TableBody className='table-body'>
                            {
                                obj?.profile_url && (
                                    <TableRow className='table-row' >
                                        <TableCell
                                            className='table-cell text-capitalize '
                                            align='left'
                                            sx={{ border: 'none !important', padding: '22px 11px 11px 0px' }}
                                            width='30%'
                                        >
                                            <img src={obj?.profile_url} alt="" width={150} height={150} />
                                            {
                                                managerStatus === 'active' ? <>
                                                    <Button
                                                        onClick={handleOpenModal}
                                                        className="btn_standard rejected "
                                                    >In Activate ?</Button>
                                                </> : <>
                                                    <Button
                                                        onClick={activateManager}
                                                        className="btn_standard approved "
                                                    >Activate ?</Button>
                                                </>
                                            }

                                        </TableCell>

                                    </TableRow>
                                )
                            }

                            {
                                obj?.name && (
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
                                            <Typography className='fs-16 fw-5 text-black'>{obj?.name}</Typography>
                                        </TableCell>
                                    </TableRow>
                                )
                            }
                            {
                                obj?.email && (
                                    <TableRow className='table-row' >
                                        <TableCell
                                            className='table-cell text-capitalize'
                                            align='left'
                                            sx={{ border: 'none !important', padding: '11px 11px 11px 0px' }}
                                            width='30%'
                                        >
                                            <Typography className='fs-14 fw-5 text-gray '>Emal</Typography>
                                        </TableCell>
                                        <TableCell className='table-cell text-capitalize' align='left' sx={{ border: 'none !important' }} >
                                            <Typography className='fs-16 fw-5 text-black'>{obj?.email}</Typography>
                                        </TableCell>
                                    </TableRow>
                                )
                            }
                            {
                                obj?.phone && (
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
                                            <Typography className='fs-16 fw-5 text-black'>{obj?.phone}</Typography>
                                        </TableCell>
                                    </TableRow>
                                )
                            }
                            {
                                obj?.manager_status && (
                                    <TableRow className='table-row' >
                                        <TableCell
                                            className='table-cell text-capitalize'
                                            align='left'
                                            sx={{ border: 'none !important', padding: '11px 11px 11px 0px' }}
                                            width='30%'
                                        >
                                            <Typography className='fs-14 fw-5 text-gray '>Status</Typography>
                                        </TableCell>
                                        <TableCell className={`table-cell text-capitalize`} align='left' sx={{ border: 'none !important' }} >

                                            <Typography className='fs-16 fw-5 text-black'>{obj?.manager_status}</Typography>
                                        </TableCell>
                                    </TableRow>
                                )
                            }



                        </TableBody>
                    </Table>
                </Box>
            </Modal>
            <InActivateManager
                handleCloseModal={handleCloseModal}
                openModal={openInActivate}
                managerStatus={managerStatus}
                setManagerStatus={setManagerStatus}
                obj={obj}
                getManagers={getManagers}
            />
        </>
    )
}

export default ViewManager
