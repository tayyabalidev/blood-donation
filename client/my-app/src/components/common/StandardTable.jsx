import React from 'react'
import {
    Box,
    Button,
    Grid,
    TextField,
    Typography,
    Menu,
    MenuItem,
    Table,
    TableBody,
    TableCell,
    TableContainer,
    TableHead,
    TableRow,
    Pagination
} from '@mui/material'
import { IMG_Dropdownicon, IMG_filter, IMG_Searchicon, IMG_sortby } from '../../helpers/Img_Constant'

const StandardTable = () => {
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
            <Box className='standard_table'>
                <Grid container className='mb-2'>
                    <Grid item sm={12} xs={12} md={9} lg={9}>
                        <Typography className='fw-6 fs-24'>All Blood Banks</Typography>
                    </Grid>
                    <Grid item sm={12} xs={12} md={3} lg={3} >
                        <Box className='flex_space_between' sx={{ gap: 2 }}>
                            <Button className='btn_outlined text_capitalize fs-14 fw-6 ps-3 pe-3'>Requests</Button>
                            <Button className='btn_standard text_capitalize fs-14 fw-6 ps-3 pe-3'>Add New</Button>
                        </Box>
                    </Grid>

                </Grid>

                <Box className='flex_space_between search_panel'>
                    <Box className="landing-searchbar" >
                        <TextField
                            className="landing-searchfiled"
                            placeholder='Search'
                            size='small'
                        // onChange={(event) => handleSearchJob(event)}
                        // onKeyDown={(e) => {
                        //     if (e.key === "Enter" && searchValue) {
                        //         searchJob()
                        //     }
                        // }}
                        />
                        <Box className="landing-dollarImg" >
                            <img src={IMG_Searchicon} alt="price" />
                        </Box>
                    </Box>

                    {/* <Box className='dflex' sx={{ gap: 2, width: '21%' }}>
                        <Button className='btn_filter text_capitalize fs-12 text-gray ps-3 pe-3'>
                            <img src={IMG_filter} alt='filter' className='me-1' />
                            Filters</Button>
                        <Button className='btn_filter text_capitalize fs-12 text-gray ps-3 pe-3'>
                            <img src={IMG_sortby} alt='filter' className='me-1' />
                            Sort by</Button>
                    </Box> */}
                </Box>

                <Box className='single_table'>
                    <TableContainer className='table'>
                        <Table aria-label="simple table" className='table-border'>
                            <TableHead className='table-head'>
                                <TableRow className='table-row'>
                                    <TableCell className='table-cell fs-14 fw-6' align='left' >Blood Bank</TableCell>
                                    <TableCell className='table-cell fs-14 fw-6' align='left' >Contact</TableCell>
                                    <TableCell className='table-cell fs-14 fw-6' align='center'>Availability</TableCell>
                                    <TableCell className='table-cell fs-14 fw-6' align='center'>Status</TableCell>
                                    <TableCell className='table-cell fs-14 fw-6' align='center'>Action</TableCell>
                                </TableRow>
                            </TableHead>
                            <TableBody className='table-body'>

                                {/* <TableRow>
                                            <TableCell colSpan={12} align="center">
                                                <CircularProgress />
                                            </TableCell>
                                        </TableRow> */}

                                {/* <TableRow>
                                                    <TableCell colSpan={4} align="center">
                                                        {t("apiKey.no-key-available")}
                                                    </TableCell>
                                                </TableRow> */}
                                {/* </> : <> */}

                                <TableRow className='table-row' key={1}>
                                    <TableCell className='table-cell text-capitalize' align='left' >
                                        <Typography className='fs-14 fw-5 text-gray'>Blood Bank Name</Typography>
                                        <Typography className='fs-12 text-gray'>Bilal chok samnabad faisalabad</Typography>
                                    </TableCell>
                                    <TableCell className='table-cell' align='left'>

                                        <Typography className='fs-14 fw-5 text-gray'>+92 324 2424242</Typography>
                                        <Typography className='fs-12 text-gray'>bloodbank@gmail.com</Typography>
                                    </TableCell>
                                    <TableCell className='table-cell' align='center' >
                                        <Typography className='fs-14 fw-5 text-gray'>22 Units</Typography>
                                        <Typography className='fs-12 text-gray'>(A+, A-, B+, B-, AP+, AB-)</Typography>

                                    </TableCell>

                                    <TableCell className='table-cell fs-10' align='center'>
                                        <Box className='approved fw-6'>
                                            Approved
                                        </Box>

                                    </TableCell>
                                    <TableCell className='table-cell' align='center'>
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
                                    </TableCell>
                                </TableRow>

                                <TableRow className='table-row' key={1}>
                                    <TableCell className='table-cell text-capitalize' align='left' >
                                        <Typography className='fs-14 fw-5 text-gray'>Blood Bank Name</Typography>
                                        <Typography className='fs-12 text-gray'>Bilal chok samnabad faisalabad</Typography>
                                    </TableCell>
                                    <TableCell className='table-cell' align='left'>

                                        <Typography className='fs-14 fw-5 text-gray'>+92 324 2424242</Typography>
                                        <Typography className='fs-12 text-gray'>bloodbank@gmail.com</Typography>
                                    </TableCell>
                                    <TableCell className='table-cell' align='center' >
                                        <Typography className='fs-14 fw-5 text-gray'>22 Units</Typography>
                                        <Typography className='fs-12 text-gray'>(A+, A-, B+, B-, AP+, AB-)</Typography>

                                    </TableCell>

                                    <TableCell className='table-cell fs-10' align='center'>
                                        <Box className='rejected fw-6'>
                                            Rejected
                                        </Box>

                                    </TableCell>
                                    <TableCell className='table-cell' align='center'>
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
                                    </TableCell>
                                </TableRow>

                                <TableRow className='table-row' key={1}>
                                    <TableCell className='table-cell text-capitalize' align='left' >
                                        <Typography className='fs-14 fw-5 text-gray'>Blood Bank Name</Typography>
                                        <Typography className='fs-12 text-gray'>Bilal chok samnabad faisalabad</Typography>
                                    </TableCell>
                                    <TableCell className='table-cell' align='left'>

                                        <Typography className='fs-14 fw-5 text-gray'>+92 324 2424242</Typography>
                                        <Typography className='fs-12 text-gray'>bloodbank@gmail.com</Typography>
                                    </TableCell>
                                    <TableCell className='table-cell' align='center' >
                                        <Typography className='fs-14 fw-5 text-gray'>22 Units</Typography>
                                        <Typography className='fs-12 text-gray'>(A+, A-, B+, B-, AP+, AB-)</Typography>

                                    </TableCell>

                                    <TableCell className='table-cell fs-10' align='center'>
                                        <Box className='pending fw-6'>
                                            Pending
                                        </Box>

                                    </TableCell>
                                    <TableCell className='table-cell' align='center'>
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
                                    </TableCell>
                                </TableRow>

                                <TableRow className='table-row' key={1}>
                                    <TableCell className='table-cell text-capitalize' align='left' >
                                        <Typography className='fs-14 fw-5 text-gray'>Blood Bank Name</Typography>
                                        <Typography className='fs-12 text-gray'>Bilal chok samnabad faisalabad</Typography>
                                    </TableCell>
                                    <TableCell className='table-cell' align='left'>

                                        <Typography className='fs-14 fw-5 text-gray'>+92 324 2424242</Typography>
                                        <Typography className='fs-12 text-gray'>bloodbank@gmail.com</Typography>
                                    </TableCell>
                                    <TableCell className='table-cell' align='center' >
                                        <Typography className='fs-14 fw-5 text-gray'>22 Units</Typography>
                                        <Typography className='fs-12 text-gray'>(A+, A-, B+, B-, AP+, AB-)</Typography>

                                    </TableCell>

                                    <TableCell className='table-cell fs-10' align='center'>
                                        <Box className='no-progress fw-6'>
                                            No Progress
                                        </Box>

                                    </TableCell>
                                    <TableCell className='table-cell' align='center'>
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
                                    </TableCell>
                                </TableRow>


                            </TableBody>
                        </Table>
                    </TableContainer >
                </Box>


            </Box>
            <Box className='flex_end mt-2'>
                <Pagination count={10} shape="rounded" />
            </Box>
        </>
    )
}

export default StandardTable
