import { Box, Menu, MenuItem } from '@mui/material'
import React from 'react'
import { IMG_Dropdownicon } from '../../helpers/Img_Constant';
import Swal from 'sweetalert2';
import toast from 'react-hot-toast';
import api from '../../Api_interceptor/Api_interceptor';

const BloodsMenu = (props) => {
    const {
        bloods,
        setBloods,
        obj
    } = props
    const [anchorEl, setAnchorEl] = React.useState(null);
    const openMenu = Boolean(anchorEl);
    const handleClick = (event) => {
        setAnchorEl(event.currentTarget);
    };
    const handleClose = () => {
        setAnchorEl(null);
    };

    const deleteBlood = async () => {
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
                await api.delete(`/bloodbank/blood/${obj?._id}`).then((res) => {
                    if (res.status === 200) {
                        const filterBloods = bloods.filter((item, i) => item._id !== obj._id)
                        setBloods(filterBloods)
                        Swal.fire({
                            title: "Deleted!",
                            text: "Blood has been deleted.",
                            icon: "success"
                        });
                    }

                }).catch((err) => {
                    toast.error(err.response.data.data.msg)
                })
            }
        });

    }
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
                    <MenuItem onClick={() => {
                        handleClose();
                        deleteBlood();
                    }}
                        className='fs-12'
                    >
                        {/* <img src={IMG_Delete} alt="" className='me-1 active' /> */}
                        Delete
                    </MenuItem>

                </Menu>
            </Box>
        </>
    )
}

export default BloodsMenu
