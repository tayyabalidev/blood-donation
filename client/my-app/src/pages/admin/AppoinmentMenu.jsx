import React, { useState } from 'react'
import ViewAppoinmentModal from '../../components/modals/ViewAppoinmentModal';
import { Box, Menu, MenuItem } from '@mui/material';
import { IMG_Dropdownicon } from '../../helpers/Img_Constant';
import Swal from 'sweetalert2';
import api from '../../Api_interceptor/Api_interceptor';
import toast from 'react-hot-toast';

const AppoinmentMenu = ({ obj, setAppoinments, appoinments }) => {
    const [anchorEl, setAnchorEl] = React.useState(null);
    const openMenu = Boolean(anchorEl);
    const handleClick = (event) => {
        setAnchorEl(event.currentTarget);
    };
    const handleClose = () => {
        setAnchorEl(null);
    };

    const deleteAppoinment = async () => {
        Swal.fire({
            title: "Are you sure?",
            text: "You won't be able to revert this!",
            icon: "warning",
            showCancelButton: true,
            confirmButtonColor: "#3085d6",
            cancelButtonColor: "#d33",
            confirmButtonText: "Yes, delete it!"
        }).then(async (result) => {
            if (result.isConfirmed) {
                await api.delete(`/admin/appoinment/${obj?._id}`).then((res) => {
                    if (res.status === 200) {
                        const filterAppoinments = appoinments.filter((item, i) => item._id !== obj._id)
                        setAppoinments(filterAppoinments)
                        Swal.fire({
                            title: "Deleted!",
                            text: "Appointment has been deleted.",
                            icon: "success"
                        });
                    }

                }).catch((err) => {
                    toast.error(err.response.data.data.msg)
                })
            }
        });

    }


    const [openModal, setOpenModal] = useState(false);
    const handleOpenView = () => setOpenModal(true);
    const handleCloseView = () => setOpenModal(false);
    return (
        <>
            <Box>
                <Box className="threeDotButton" onClick={handleClick} >

                    <img src={IMG_Dropdownicon} alt=""
                        height='10px' width='5px'
                        id="basic-button"
                        aria-controls={openMenu ? 'basic-menu' : undefined}
                        aria-haspopup="true"
                        aria-expanded={openMenu ? 'true' : undefined}

                    />

                </Box>
                <Menu
                    id="basic-menu"
                    className='active-menu'
                    anchorEl={anchorEl}
                    open={openMenu}
                    disableScrollLock={true}
                    transformOrigin={{ vertical: "top", horizontal: "right" }}
                    anchorOrigin={{ vertical: "bottom", horizontal: "right" }}
                    onClose={handleClose}

                    MenuListProps={{
                        'aria-labelledby': 'basic-button',
                    }}
                    sx={{
                        '.css-3dzjca-MuiPaper-root-MuiPopover-paper-MuiMenu-paper': {
                            boxShadow: '0px 1px 4px #15223214 !important',
                            borderRadius: '6px',
                        }
                    }}

                >
                    <MenuItem onClick={() => { handleClose(); handleOpenView(); }}
                        className='fs-12'
                    >
                        View
                    </MenuItem>
                    <MenuItem onClick={() => { handleClose(); deleteAppoinment() }}
                        className='fs-12'
                    >
                        {/* <img src={IMG_Delete} alt="" className='me-1 active' /> */}
                        Delete
                    </MenuItem>
                </Menu>
            </Box>
            <ViewAppoinmentModal
                openModal={openModal}
                handleClose={handleCloseView}
                obj={obj}
            />
        </>
    )
}

export default AppoinmentMenu
