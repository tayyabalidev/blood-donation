import MenuIcon from '@mui/icons-material/Menu';
import AppBar from '@mui/material/AppBar';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import CssBaseline from '@mui/material/CssBaseline';
import Divider from '@mui/material/Divider';
import Drawer from '@mui/material/Drawer';
import IconButton from '@mui/material/IconButton';
import List from '@mui/material/List';
import ListItem from '@mui/material/ListItem';
import ListItemButton from '@mui/material/ListItemButton';
import ListItemText from '@mui/material/ListItemText';
import Toolbar from '@mui/material/Toolbar';
import Typography from '@mui/material/Typography';
import PropTypes from 'prop-types';
import * as React from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { IMG_Logo } from '../../helpers/Img_Constant';

const drawerWidth = 200;
const navItems = ['Home', 'About', 'Contact'];

function Navbar(props) {
    const navigate = useNavigate()
    const { pathname } = useLocation()

    const { window } = props;
    const [mobileOpen, setMobileOpen] = React.useState(false);

    const handleDrawerToggle = () => {
        setMobileOpen((prevState) => !prevState);
    };

    const drawer = (
        <Box onClick={handleDrawerToggle} sx={{ textAlign: 'center' }}>
            <Typography variant="h6" sx={{ my: 2 }}>
                Blood Donation
            </Typography>
            <Divider />
            <List>
                <ListItem disablePadding>
                    <ListItemButton sx={{ textAlign: 'center' }} onClick={() => navigate('/')}>
                        <ListItemText primary='Home' />
                    </ListItemButton>
                </ListItem>

                <ListItem disablePadding>
                    <ListItemButton sx={{ textAlign: 'center' }} onClick={() => navigate('/reg_donor')}>
                        <ListItemText primary='Donor' />
                    </ListItemButton>
                </ListItem>

                <ListItem disablePadding>
                    <ListItemButton sx={{ textAlign: 'center' }} onClick={() => navigate('/find_blood')}>
                        <ListItemText primary='Find Blood' />
                    </ListItemButton>
                </ListItem>

                <ListItem disablePadding>
                    <ListItemButton sx={{ textAlign: 'center' }} onClick={() => navigate('/reg_bank')}>
                        <ListItemText primary='Register Blood Bank' />
                    </ListItemButton>
                </ListItem>
            </List>
        </Box>
    );

    const container = window !== undefined ? () => window().document.body : undefined;

    return (
        <Box sx={{ display: 'flex' }}>
            <CssBaseline />
            <AppBar component="" className="navbar_nav mb-5">
                <Toolbar>
                    <IconButton
                        color="inherit"
                        aria-label="open drawer"
                        edge="start"
                        onClick={handleDrawerToggle}
                        sx={{ mr: 2, display: { sm: 'none' } }}
                    >
                        <MenuIcon />
                    </IconButton>
                    <Typography
                        component="div"
                        sx={{ flexGrow: 1, display: { xs: 'none', sm: 'block' } }}

                    >
                        <img
                            className='c-pointer py-1'
                            src={IMG_Logo} alt="png"
                            onClick={() => navigate('/')}
                        />
                    </Typography>
                    <Box sx={{ display: { xs: 'none', sm: 'block' } }}>
                        <Button
                            className={`text_capitalize fs-16 fw-5 me-4 font_f btn_nav ${pathname === '/' && 'active'}`}
                            color="inherit"
                            onClick={() => navigate('/')}
                        >Home</Button>

                        <Button className={`text_capitalize fs-16 fw-5 me-4 font_f btn_nav ${pathname === '/reg_donor' && 'active'}`}
                            color="inherit"
                            onClick={() => navigate('/reg_donor')}
                        >Donate Blood</Button>

                        <Button className={`text_capitalize fs-16 fw-5 me-4 font_f btn_nav  ${pathname === '/find_blood' && 'active'}`}
                            color="inherit"
                            onClick={() => navigate('/find_blood')}
                        >Find Blood</Button>

                        <Button className={`text_capitalize fs-16 fw-5 me-4 font_f btn_nav  ${pathname === '/reg_bank' && 'active'}`}
                            color="inherit"
                            onClick={() => navigate('/reg_bank')}
                        >Blood Bank</Button>
                        <Button className={`text_capitalize fs-16 fw-7 me-4 font_f btn_nav active`}
                            color="inherit"
                            onClick={() => navigate('/login')}
                        >Sign In</Button>

                    </Box>
                </Toolbar>
            </AppBar>
            <nav>
                <Drawer
                    container={container}
                    variant="temporary"
                    open={mobileOpen}
                    onClose={handleDrawerToggle}
                    ModalProps={{
                        keepMounted: true, // Better open performance on mobile.
                    }}
                    sx={{
                        display: { xs: 'block', sm: 'none' },
                        '& .MuiDrawer-paper': { boxSizing: 'border-box', width: drawerWidth },
                    }}
                >
                    {drawer}
                </Drawer>
            </nav>
            <Box component="main" sx={{ p: 3 }}>
            </Box>
        </Box>
    );
}

Navbar.propTypes = {
    /**
     * Injected by the documentation to work in an iframe.
     * You won't need it on your project.
     */
    window: PropTypes.func,
};

export default Navbar;

