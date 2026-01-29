import { Box, Button, Modal, Typography } from '@mui/material'
import React, { useState } from 'react'
import RequestBlood from '../../pages/guest/RequestBlood';

const ListBloodBanks = ({ obj, bloodType }) => {
    const [openModal, setOpenModal] = useState(false);
    const handleOpen = () => setOpenModal(true);
    const handleClose = () => setOpenModal(false);
    return (
        <>
            <Box className='single_bank flex_space_between' >
                <Box className='bank_des'>
                    <Typography className='fs-20 fw-5 text-gray'>{obj?.name}</Typography>
                    <Typography className='fs-16 text-gray'>{obj?.address}</Typography>
                </Box>
                <Button onClick={handleOpen} className='text_capitalize fs-14 fw-6 btn_req' variant='contained'>Request Blood</Button>
            </Box>
            <Modal
                open={openModal}
                onClose={handleClose}
                aria-labelledby="modal-modal-title"
                aria-describedby="modal-modal-description"
                className='modalWindow'
            >
                <RequestBlood handleClose={handleClose} obj={obj} bloodType={bloodType} />
            </Modal>
        </>
    )
}

export default ListBloodBanks
