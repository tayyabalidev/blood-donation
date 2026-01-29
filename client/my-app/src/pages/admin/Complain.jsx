import TabContext from '@mui/lab/TabContext';
import TabList from '@mui/lab/TabList';
import TabPanel from '@mui/lab/TabPanel';
import {
    Box
} from '@mui/material';
import Tab from '@mui/material/Tab';
import React, { useState, useEffect } from 'react';
import ComplainsTable from '../../components/admin/ComplainsTable';
import api from '../../Api_interceptor/Api_interceptor';

const Complain = () => {
    const [value, setValue] = useState('1');
    const handleChange = (event, newValue) => {
        setValue(newValue);
    };

    const [complains, setComplains] = useState([])
    const [resolved, setResolved] = useState([])
    const [unresolved, setUnresolved] = useState([])
    const [pending, setPending] = useState([])
    const [loading, setLoading] = useState(false)
    const [query, setQuery] = useState({
        totalPage: null,
        page: 1,
        search: '',
    });

    //  Get all blood banks
    const getAllComplains = async (page, search) => {
        setLoading(true)
        await api.get(`/admin/complaints?page=${page}&search=${search}`).then((res) => {
            const response = res.data.data;
            setComplains(response?.complaints)
            setResolved(response?.complaints.filter((item) => item.status === 'resolved'))
            setUnresolved(response?.complaints.filter((item) => item.status === 'unresolved'))
            setPending(response?.complaints.filter((item) => item.status === 'pending'))
            setQuery((prevQuery) => ({
                ...prevQuery,
                totalPage: response.totalPages
            }))
            setLoading(false)
        }).catch((err) => {
            toast.error(err.response.data.msg)
            setLoading(false)
        })
    }
    useEffect(() => {
        getAllComplains(query.page, query.search)
    }, [])


    //  Handle Search
    const handleSearch = (e) => {
        if (query.search === '') {
            getAllComplains(1, '')
        }
        setQuery((prevQuery) => ({
            ...prevQuery,
            search: e.target.value
        }))
        getAllComplains(query.page, query.search)
    }

    // Hanle page change
    const handleChangePage = (e, newPage) => {
        setQuery((prevQuery) => ({
            ...prevQuery,
            page: newPage
        }))
        getAllComplains(newPage, query.search)
    }
    return (
        <Box>
            <Box className='standard_user_detail'>
                <TabContext value={value}>
                    <Box sx={{ borderBottom: 1, borderColor: 'divider' }}>
                        <TabList onChange={handleChange} aria-label="lab API tabs example">
                            <Tab className='text_capitalize text-gray fs-16 fw-6 ms-0' label="All" value="1" />

                            <Tab className='text_capitalize text-gray fs-16 fw-6 ms-0' label="Unresolved" value="2" />
                            <Tab className='text_capitalize text-gray fs-16 fw-6' label="Resolved" value="3" />
                            <Tab className='text_capitalize text-gray fs-16 fw-6' label="Pending" value="4" />

                        </TabList>
                    </Box>
                </TabContext>

                {/* </Box> */}

            </Box>
            <Box className='mt-3'>
                <TabContext value={value}>

                    <TabPanel value="1" sx={{ p: 0 }}>
                        <ComplainsTable
                            data={complains}
                            setData={setComplains}
                            title='All Complaints'
                            handleSearch={handleSearch}
                            handleChangePage={handleChangePage}
                            query={query}
                            loading={loading}
                        />
                    </TabPanel>
                    <TabPanel value="2" sx={{ p: 0 }}>
                        <ComplainsTable
                            data={unresolved}
                            setData={setUnresolved}
                            title='Un-Resolved Complaints'
                            handleSearch={handleSearch}
                            handleChangePage={handleChangePage}
                            query={query}
                            loading={loading}
                        />
                    </TabPanel>

                    <TabPanel value="3" sx={{ p: 0 }}>
                        <ComplainsTable
                            data={resolved}
                            setData={setResolved}
                            title='Resolved Complaints'
                            handleSearch={handleSearch}
                            handleChangePage={handleChangePage}
                            query={query}
                            loading={loading}
                        />
                    </TabPanel>

                    <TabPanel value="4" sx={{ p: 0 }}>
                        <ComplainsTable
                            data={pending}
                            title='Pending Complaints'
                            handleSearch={handleSearch}
                            handleChangePage={handleChangePage}
                            query={query}
                            loading={loading}
                        />
                    </TabPanel>
                </TabContext>
            </Box>
        </Box>
    )
}

export default Complain
