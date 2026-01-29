import ChevronLeftIcon from '@mui/icons-material/ChevronLeft'; // Use your icons here
import ChevronRightIcon from '@mui/icons-material/ChevronRight'; // Use your icons here
import { Container } from '@mui/material';
import Box from '@mui/material/Box';
import Divider from '@mui/material/Divider';
import Drawer from '@mui/material/Drawer';
import List from '@mui/material/List';
import ListItem from '@mui/material/ListItem';
import ListItemButton from '@mui/material/ListItemButton';
import ListItemIcon from '@mui/material/ListItemIcon';
import ListItemText from '@mui/material/ListItemText';
import { useTheme } from '@mui/material/styles';
import Typography from '@mui/material/Typography';
import * as React from 'react';
import toast from 'react-hot-toast';
import { useLocation, useNavigate } from 'react-router-dom';
import {
    IMG_blood_icon,
    IMG_icon_appoinment,
    IMG_icon_bank,
    IMG_icon_donor,
    IMG_icon_home,
    IMG_icon_logout,
    IMG_icon_manager,
    IMG_icon_patient,
    IMG_icon_setting,
    IMG_key,
    IMG_Logo,
    IMG_Support
} from '../../helpers/Img_Constant';

const drawerWidth = 260;

const openedMixin = (theme) => ({
    width: drawerWidth,
    transition: theme.transitions.create('width', {
        easing: theme.transitions.easing.sharp,
        duration: theme.transitions.duration.enteringScreen,
    }),
    overflowX: 'hidden',
});

const closedMixin = (theme) => ({
    transition: theme.transitions.create('width', {
        easing: theme.transitions.easing.sharp,
        duration: theme.transitions.duration.leavingScreen,
    }),
    overflowX: 'hidden',
    width: `calc(${theme.spacing(7)} + 10px)`,
    [theme.breakpoints.up('sm')]: {
        width: `calc(${theme.spacing(8)} + 39px)`,
    },
});

const Sidebar = ({ bloodbankUpdate }) => {
    const [userDetail, setUserDetail] = React.useState()
    React.useEffect(() => {

        setUserDetail(JSON.parse(localStorage.getItem('user_details')));
    }, [bloodbankUpdate])
    const navigate = useNavigate()
    const theme = useTheme();
    const [open, setOpen] = React.useState(true);
    const { pathname } = useLocation();

    const items = [
        { name: 'Home', img: IMG_icon_home, path: '/admin/dashboard' },
        { name: 'Blood Banks', img: IMG_icon_bank, path: '/admin/blood-banks' },
        { name: 'Donors', img: IMG_icon_donor, path: '/admin/donors' },
        { name: 'Patients', img: IMG_icon_patient, path: '/admin/patients' },
        { name: 'Appoinments', img: IMG_icon_appoinment, path: '/admin/appoinments' },
        { name: 'Managers', img: IMG_icon_manager, path: '/admin/managers' },
        { name: 'Bloods', img: IMG_blood_icon, path: '/admin/bloods' },

    ];

    const itemBottom = [
        { name: 'Support', img: IMG_blood_icon, path: '/admin/support' },
        { name: 'Settings', img: IMG_icon_setting, path: '/admin/setting' },
        { name: 'Logout', img: IMG_icon_logout, path: '/admin/logout' }
    ];

    const handleDrawerOpen = () => {
        setOpen(true);
    };

    const handleDrawerClose = () => {
        setOpen(false);
    };
    const logoutFunction = () => {
        localStorage.removeItem("token");
        localStorage.removeItem("user_details");
        toast.success('Logout Successfully...')
        navigate('/')

    }
    return (
        <Box sx={{ display: 'flex' }} className='layout_sidebar'>
            <Drawer
                sx={{
                    width: drawerWidth,
                    flexShrink: 0,
                    whiteSpace: 'nowrap',

                    boxSizing: 'border-box',
                    ...(open && {
                        ...openedMixin(theme),
                        '& .MuiDrawer-paper': openedMixin(theme),
                    }),
                    ...(!open && {
                        ...closedMixin(theme),
                        '& .MuiDrawer-paper': closedMixin(theme),
                    }),

                }}
                variant="permanent"
                anchor="left"

            >
                <Container>
                    <Box className='dflex mt-1' sx={{ display: 'flex', alignItems: 'center' }}>

                        {
                            open ? (
                                <>
                                    <img src={IMG_Logo} alt="logo" className='mb-1' />

                                </>
                            ) : (
                                <img src='/Logo.svg' alt="logo" className='mb-1 ms-2 ps-2' />
                            )
                        }

                        {open && (
                            <div className='icon_btn' onClick={handleDrawerClose} sx={{ position: 'absolute', top: 16, right: 16, }}>
                                <ChevronLeftIcon sx={{ borderRadius: '10px', }} />
                            </div>
                        )}
                    </Box>
                    <Divider />
                    {open && ( // Conditionally render user profile section
                        <Box
                            onClick={() => navigate('/admin/profile')}
                            className='text-center c-pointer pt-2 pb-1' sx={{ transition: '0.5s ease-in-out' }}>
                            <img src={userDetail?.profile_url} alt='user_img' width='50px' height='50px' />
                            <Typography className='fs-16 fw-6 text-lightRed'>{userDetail?.name}</Typography>
                            <Typography className='fs-10 text-gray'>{userDetail?.role}</Typography>
                        </Box>
                    )}
                    <Divider />
                    <List className=''>
                        {items.map((item, index) => (
                            <ListItem key={index} disablePadding className='my-nav'>
                                <ListItemButton
                                    className={`${pathname === item?.path && 'active'}`}
                                    onClick={() => navigate(item?.path)}
                                >
                                    <ListItemIcon>
                                        <img src={item?.img} alt="icon"
                                            className={`${!open && 'mt-1 mb-1'}`}
                                        />
                                    </ListItemIcon>
                                    {
                                        open && (<ListItemText primary={item?.name} />)
                                    }

                                </ListItemButton>
                            </ListItem>
                        ))}
                    </List>
                    <Divider />
                    <List>
                        <ListItem disablePadding>
                            <ListItemButton onClick={() => navigate('/admin/support')}>
                                <ListItemIcon>
                                    <img src={IMG_Support} alt="icon"
                                        className={`${!open && 'mt-1 mb-1'}`}
                                    />
                                </ListItemIcon>
                                {open && (<ListItemText primary='Support' />)}
                            </ListItemButton>
                        </ListItem>
                        <ListItem disablePadding>
                            <ListItemButton
                                onClick={() => navigate('/admin/change-password')}
                            >
                                <ListItemIcon>
                                    <img src={IMG_key} alt="icon"
                                        className={`${!open && 'mt-1 mb-1'}`}
                                    />
                                </ListItemIcon>
                                {open && (<ListItemText primary='Change Password' />)}
                            </ListItemButton>
                        </ListItem>
                        <ListItem disablePadding>
                            <ListItemButton onClick={logoutFunction}>
                                <ListItemIcon>
                                    <img src={IMG_icon_logout} alt="icon"
                                        className={`${!open && 'mt-1 mb-1'}`}
                                    />
                                </ListItemIcon>
                                {open && (<ListItemText primary='Logout' />)}
                            </ListItemButton>
                        </ListItem>


                    </List>
                </Container>
                {!open && (
                    <Box
                        onClick={handleDrawerOpen}
                        sx={{
                            position: 'absolute',
                            top: 0,
                            left: drawerWidth - 158,
                            zIndex: theme.zIndex.drawer + 1,
                            cursor: 'pointer !important',
                            transition: '0.5s ease-in-out !important',

                        }}
                    >
                        <ChevronRightIcon
                        />
                    </Box>
                )}
            </Drawer>

        </Box>
    );
};

export default Sidebar;
