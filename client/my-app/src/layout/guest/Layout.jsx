import React from 'react'
import { Box, Container } from '@mui/material'
import Navbar from './Navbar'

const Layout = () => {
    return (
        <Box className='layout_guest'>
            <Container >
                <Navbar />
            </Container>
        </Box>
    )
}

export default Layout
