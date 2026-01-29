import { Box, Menu, MenuItem } from '@mui/material';
import React, { useState } from 'react'
import { IMG_Dropdownicon } from '../../../helpers/Img_Constant';
import ViewManager from '../../modals/ViewManager';
import api from '../../../Api_interceptor/Api_interceptor';
import Swal from 'sweetalert2';
import toast from 'react-hot-toast';

const ManagerMenu = ({ obj, getManagers, setManagers, managers }) => {
    const [anchorEl, setAnchorEl] = React.useState(null);
    const openMenu = Boolean(anchorEl);

    const handleClick = (event) => {
        setAnchorEl(event.currentTarget);
    };
    const handleClose = () => {
        setAnchorEl(null);
    };

    const deleteManager = () => {
        Swal.fire({
            title: "Are you sure?",
            text: "This will not retrive",
            icon: "warning",
            showCancelButton: true,
            confirmButtonColor: "#3085d6",
            cancelButtonColor: "#d33",
            confirmButtonText: "Yes,delete it!"
        }).then(async (result) => {
            if (result.isConfirmed) {
                await api.delete(`/admin/manager/${obj?._id}`).then((res) => {
                    const filterManager = managers.filter((item) => obj._id !== item._id)
                    setManagers(filterManager)
                    Swal.fire({
                        title: "Successfully!",
                        text: "Manager has been deleted.",
                        icon: "success"
                    });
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
                    <MenuItem onClick={() => { handleClose(); handleOpenView() }}
                        className='fs-12'
                    >
                        View
                    </MenuItem>
                    <MenuItem onClick={() => { handleClose(); deleteManager() }}
                        className='fs-12'
                    >
                        Delete
                    </MenuItem>

                </Menu>
            </Box>
            <ViewManager
                openModal={openModal}
                handleClose={handleCloseView}
                obj={obj}
                getManagers={getManagers}
            />
        </>
    )
}

export default ManagerMenu
