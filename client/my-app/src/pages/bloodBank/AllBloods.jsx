import {
    Box,
    Button,
    Grid,
    Pagination,
    TextField,
    Typography
} from '@mui/material'
import React, { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import api from '../../Api_interceptor/Api_interceptor'
import BloodsTable from '../../components/bloodbank/BloodsTable'
import { IMG_filter, IMG_Searchicon, IMG_sortby } from '../../helpers/Img_Constant'

const AllBloods = () => {
    const [loading, setLoading] = useState(false)
    const [totalPage, setTotalPage] = useState(1)
    const [bloods, setBloods] = useState([])
    const [search, setSearch] = useState('')
    const [page, setPage] = useState(1)


    const getBloods = async (page, search) => {
        setLoading(true)
        await api.get(`/bloodbank/bloods?page=${page}&search=${search}`).then((res) => {
            setTotalPage(res?.data?.data?.totalPages)
            setBloods(res?.data?.data?.bloods.filter(item => item?.donor !== null))
            setLoading(false)
        }).catch((err) => {
            console.log(err.response.data.data)
            setLoading(false)
        })
    }
    useEffect(() => {

        getBloods(1, '')
    }, [])

    const handleSearch = (e) => {
        setSearch(e.target.value)
        getBloods(page, search)
    }

    // Hanle page change
    const handleChangePage = (e, newPage) => {
        setPage(newPage)
        getBloods(newPage, search)
    }
    useEffect(() => {
        if (search === '') {
            getBloods(1, '')
        }
    }, [search])


    return (
        <>
            <Box className='standard_table'>
                <Grid container className='mb-2'>
                    <Grid item sm={12} xs={12} md={10.6} lg={10.6}>
                        <Typography className='fw-6 fs-24'>All Bloods</Typography>
                    </Grid>


                </Grid>

                <Box className='flex_space_between search_panel'>
                    <Box className="landing-searchbar" >
                        <TextField
                            className="landing-searchfiled"
                            placeholder='Search'
                            size='small'
                            value={search}
                            onChange={(event) => handleSearch(event)}
                        />
                        <Box className="landing-dollarImg" >
                            <img src={IMG_Searchicon} alt="price" />
                        </Box>
                    </Box>
                </Box>

                <BloodsTable
                    loading={loading}
                    bloods={bloods}
                    setBloods={setBloods}
                    isAdmin={false}
                />


            </Box>
            <Box className='flex_end mt-2'>
                {
                    totalPage !== 1 && <Pagination count={totalPage} page={page} onChange={handleChangePage} shape="rounded" />
                }
            </Box>


        </>
    )
}

export default AllBloods
