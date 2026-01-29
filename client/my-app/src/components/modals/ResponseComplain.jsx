import CloseIcon from '@mui/icons-material/Close';
import { Box, Button, Grid, Modal, TextareaAutosize, TextField, Typography } from '@mui/material';
import React, { useState } from 'react';
import toast from 'react-hot-toast';
import Swal from 'sweetalert2';
import api from '../../Api_interceptor/Api_interceptor';

const ResponseComplain = (props) => {
    const { handleCloseModal, openModal, obj } = props;
    const [isFocused, setIsFocused] = useState(false);
    const [reason, setReason] = useState('')

    const focusStyle = {
        borderColor: '#3B295D',
        outline: 'none',
    };

    const sendResponse = async () => {
        if (reason === '') {
            return toast.error('Description is required Field')
        }
        await api.post('/admin/complain/response', {
            description: reason,
            email: obj?.complainant_email,
            complain_id: obj?._id,
        }).then((res) => {
            setReason('')
            handleCloseModal();

            Swal.fire({
                title: "Response to Complain",
                text: 'Response has been sent sucessfully',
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
                        <Typography variant='h5' className='fw-7'>Response to Complain</Typography>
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
                                value={obj?.complainant_name}
                                disabled={true}
                            />
                        </Grid>
                        <Grid item sm={12} xs={12} md={6} lg={6}>
                            <Typography className="fs-14 fw-6 text-dark mb-1">Email</Typography>
                            <TextField
                                fullWidth
                                type='text'
                                placeholder='Email'
                                value={obj?.complainant_email}
                                disabled={true}
                            />
                        </Grid>



                        <Grid item sm={12} xs={12} md={12} lg={12}>
                            <Typography className="fs-14 fw-6 text-dark mb-1">Description</Typography>
                            <TextareaAutosize
                                className='bg_white textarea'
                                placeholder='Description...'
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
                            onClick={sendResponse}
                            className='btn_outlined fw-6 text_capitalize'
                            sx={{ width: '120px' }}
                        >
                            Send
                        </Button>

                    </Box>
                </Box>
            </Modal>
        </>
    );
}

export default ResponseComplain;
