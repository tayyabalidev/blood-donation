import React, { useState } from 'react';
import CloseIcon from '@mui/icons-material/Close';
import { Box, Button, FormControl, Grid, MenuItem, Modal, OutlinedInput, Select, TextareaAutosize, TextField, Typography } from '@mui/material';
import PhoneInput from 'react-phone-input-2';
import { useFormik } from 'formik';
import * as Yup from 'yup';
import api from '../../Api_interceptor/Api_interceptor';
import Swal from 'sweetalert2';
import toast from 'react-hot-toast';

const InActivateManager = (props) => {
    const { handleCloseModal, openModal, obj, setManagerStatus, getManagers } = props;
    const [isFocused, setIsFocused] = useState(false);
    const [reason, setReason] = useState('')

    const focusStyle = {
        borderColor: '#3B295D',
        outline: 'none',
    };

    const inActiveManagerHandle = async () => {
        if (reason === '') {
            return toast.error('Reason is required Field')
        }
        await api.post('/admin/in_active_manager', {
            manager_id: obj?._id,
            reason,
            email: obj?.email
        }).then((res) => {
            setManagerStatus('in_active')
            handleCloseModal();
            getManagers(1, '')
            Swal.fire({
                title: "In Activate Manager",
                text: 'Manager has been in activate sucessfully',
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
                onClose={handleCloseModal}
                aria-labelledby="modal-modal-title"
                aria-describedby="modal-modal-description"
                className='modalWindow'
            >
                <Box className='bg_gray appoinmentModal' sx={{ width: '50%' }}>

                    <Box className='flex_space_between'>
                        <Typography variant='h5' className='fw-7'>In Activate Manager</Typography>
                        <Typography className='c-pointer' onClick={handleCloseModal}>
                            <CloseIcon />
                        </Typography>
                    </Box>
                    <Grid container columnSpacing={1} rowSpacing={1} className='mt-1'>
                        <Grid item sm={12} xs={12} md={6} lg={6}>
                            <Typography className="fs-14 fw-6 text-dark mb-1">Name</Typography>
                            <TextField
                                fullWidth
                                type='text'
                                placeholder='Name'
                                value={obj?.name}
                                disabled={true}
                            />
                        </Grid>
                        <Grid item sm={12} xs={12} md={6} lg={6}>
                            <Typography className="fs-14 fw-6 text-dark mb-1">Email</Typography>
                            <TextField
                                fullWidth
                                type='text'
                                placeholder='Email'
                                value={obj?.email}
                                disabled={true}
                            />
                        </Grid>



                        <Grid item sm={12} xs={12} md={12} lg={12}>
                            <Typography className="fs-14 fw-6 text-dark mb-1">Reason</Typography>
                            <TextareaAutosize
                                className='bg_white textarea'
                                placeholder='Reason'
                                onFocus={() => setIsFocused(true)}
                                onBlur={() => setIsFocused(false)}
                                style={isFocused ? focusStyle : {}}
                                minRows={7}
                                maxRows={7}
                                value={reason}
                                onChange={(e) => setReason(e.target.value)}
                            />

                        </Grid>
                    </Grid>
                    <Box className='flex_space_between mt-2'>
                        <Button
                            onClick={handleCloseModal}
                            className='btn_outlined fw-6 text_capitalize'
                            sx={{ width: '120px' }}
                        >
                            Cancel
                        </Button>
                        <Button
                            type="submit"
                            className='btn_standard fw-6 text_capitalize'
                            sx={{ width: '120px' }}
                            onClick={inActiveManagerHandle}
                        >
                            In Activate
                        </Button>
                    </Box>
                </Box>
            </Modal>
        </>
    );
}

export default InActivateManager;
