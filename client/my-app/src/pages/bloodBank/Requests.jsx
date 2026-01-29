import TabContext from '@mui/lab/TabContext';
import TabList from '@mui/lab/TabList';
import TabPanel from '@mui/lab/TabPanel';
import {
    Box
} from '@mui/material';
import Tab from '@mui/material/Tab';
import React, { useState } from 'react';
import DonorsTable from '../../components/bloodbank/donor/DonorsTable';
import PatientsTable from '../../components/bloodbank/patient/PatientsTable';

const Requests = () => {
    const [value, setValue] = useState('1');


    const handleChange = (event, newValue) => {
        setValue(newValue);
    };
    return (
        <Box>
            <Box className='standard_user_detail'>
                <TabContext value={value}>
                    <Box sx={{ borderBottom: 1, borderColor: 'divider' }}>
                        <TabList onChange={handleChange} aria-label="lab API tabs example">
                            <Tab className='text_capitalize text-gray fs-16 fw-6 ms-0' label="Patients Requests" value="1" />
                            <Tab className='text_capitalize text-gray fs-16 fw-6' label="Donors Requests" value="2" />

                        </TabList>
                    </Box>
                </TabContext>

                {/* </Box> */}

            </Box>
            <Box className='mt-3'>
                <TabContext value={value}>

                    <TabPanel value="1" sx={{ p: 0 }}>
                        <PatientsTable statusRequest='requested' />
                    </TabPanel>

                    <TabPanel value="2" sx={{ p: 0 }}>
                        <DonorsTable statusRequest='requested' />
                    </TabPanel>
                </TabContext>
            </Box>
        </Box>
    )
}

export default Requests
