import React, { useState, useEffect } from 'react'
import AdminBloodBankPatientsTable from '../../components/admin/bloodBank/AdminBloodBankPatientsTable'
import api from '../../Api_interceptor/Api_interceptor'

const AllPatients = () => {
    const [loading, setLoading] = useState(false)
    const [totalPage, setTotalPage] = useState(1)
    const [patients, setPatients] = useState([])


    const getAllPatients = async (page, search) => {
        setLoading(true)
        await api.get(`/admin/patients?page=${page}&search=${search}`).then((res) => {

            setTotalPage(res?.data?.data?.totalPages)
            setPatients(res?.data?.data?.patients)
            setLoading(false)
        }).catch((err) => {
            console.log(err.response.data.data)
            setLoading(false)
        })
    }
    useEffect(() => {
        getAllPatients(1, '')
    }, [])
    return (
        <>
            <AdminBloodBankPatientsTable
                getBloodBankPatients={getAllPatients}
                patients={patients}
                loading={loading}
                setLoading={setLoading}
                setPatients={setPatients}
                totalPage={totalPage}
            />
        </>
    )
}

export default AllPatients
