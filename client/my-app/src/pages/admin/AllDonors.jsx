import React, { useState, useEffect } from 'react'
import AdminBloodBankDonorsTable from '../../components/admin/bloodBank/AdminBloodBankDonorsTable'
import api from '../../Api_interceptor/Api_interceptor'

const AllDonors = () => {
    const [count, setCount] = useState()
    const [loading, setLoading] = useState(false)
    const [totalPage, setTotalPage] = useState(1)
    const [donors, setDonors] = useState([])


    const getAllDonors = async (page, search) => {
        setLoading(true)
        await api.get(`/admin/donors?page=${page}&search=${search}`).then((res) => {

            setTotalPage(res?.data?.data?.totalPages)
            setDonors(res?.data?.data?.donors)
            setLoading(false)
        }).catch((err) => {
            console.log(err.response.data.data)
            setLoading(false)
        })
    }
    useEffect(() => {
        getAllDonors(1, '')
    }, [])
    return (
        <>

            <AdminBloodBankDonorsTable
                getBloodBankDonors={getAllDonors}
                donors={donors}
                loading={loading}
                setLoading={setLoading}
                setDonors={setDonors}
                totalPage={totalPage}
            />
        </>
    )
}

export default AllDonors
