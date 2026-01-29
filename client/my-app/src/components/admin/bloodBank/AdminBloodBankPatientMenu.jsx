import { Box, Menu, MenuItem } from '@mui/material'
import React from 'react'
import { IMG_Dropdownicon } from '../../../helpers/Img_Constant'

const AdminBloodBankPatientMenu = () => {
    const [anchorEl, setAnchorEl] = React.useState(null);
    const openMenu = Boolean(anchorEl);
    const handleClick = (event) => {
        setAnchorEl(event.currentTarget);
    };
    const handleClose = () => {
        setAnchorEl(null);
    };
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
                    <MenuItem onClick={() => { handleClose() }}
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

export default AdminBloodBankPatientMenu
