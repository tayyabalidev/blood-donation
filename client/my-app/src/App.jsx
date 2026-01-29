import "react-datepicker/dist/react-datepicker.css";
import { Helmet } from 'react-helmet';
import { Route, Routes, useLocation } from 'react-router-dom';
import Home from './pages/guest/Home';
import Login from "./pages/guest/Login";
import RegisterBank from "./pages/guest/RegisterBank";
import RegisterDonor from './pages/guest/RegisterDonor';
import RequestBlood from "./pages/guest/RequestBlood";
import './scss/App.scss';
import FindBlood from "./pages/guest/FindBlood";
import AdminLayout from "./layout/dashboard/admin/AdminLayout";
import AdminDashboard from "./pages/admin/AdminDashboard";
import BloodBanks from "./pages/admin/BloodBank/BloodBanks";
import BloodBankDetail from "./pages/admin/BloodBank/BloodBankDetail";
import AllDonors from "./pages/admin/AllDonors";
import DonorDetail from "./pages/admin/DonorDetail";
import AllPatients from "./pages/admin/AllPatients";
import PatientDetail from "./pages/admin/PatientDetail";
import AllManagers from "./pages/admin/AllManagers";
import BloodBankLayout from "./layout/dashboard/bloodbank/BloodBankLayout";
import BloodBankDashboard from "./pages/bloodBank/BloodBankDashboard";
import BloodBankDonors from "./pages/bloodBank/BloodBankDonors";
import BloodBankDonorDetail from "./pages/bloodBank/BloodBankDonorDetail";
import BloodBankPatients from "./pages/bloodBank/BloodBankPatients";
import BloodBankPatientDetail from "./pages/bloodBank/BloodBankPatientDetail";
import Events from "./pages/bloodBank/Events";
import Requests from "./pages/bloodBank/Requests";
import AllAppoinments from "./pages/admin/AllAppoinments";
import AllBloods from "./pages/bloodBank/AllBloods";
import AdminAllBloods from "./pages/admin/AdminAllBloods";
import BloodBankProfile from "./pages/bloodBank/BloodBankProfile";
import { useState } from "react";
import ChangePassword from "./pages/bloodBank/ChangePassword";
import AdminProfile from "./pages/admin/AdminProfile";
import Support from "./pages/guest/Support";
import Complain from "./pages/admin/Complain";



function App() {
  const [bloodbankUpdate, setBloodbankUpdate] = useState(false)
  const { pathname } = useLocation();
  const getTitle = () => {
    switch (true) {
      case pathname === '/':
        return 'Home'
      case pathname === '/login':
        return 'Login'
      case pathname === '/reg_donor':
        return 'Register Donor'
      case pathname === '/find_blood':
        return 'Find Blood'
      case pathname === '/reg_bank':
        return 'Register Blood Bank'
      default:
        return 'Default Title'
    }
  }

  return (
    <>
      <Helmet>
        <title>{`${getTitle()}`} | Save It </title>
      </Helmet>

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path='/support' element={<Support />} />
        <Route path="/reg_donor" element={<RegisterDonor />} />
        <Route path="/req_blood" element={<RequestBlood />} />
        <Route path="/find_blood" element={<FindBlood />} />
        <Route path="/reg_bank" element={<RegisterBank />} />
        <Route path="/login" element={<Login />} />

        {/* Admin layout */}
        <Route path="/admin" element={<AdminLayout bloodbankUpdate={bloodbankUpdate} />}>
          <Route path='dashboard' element={<AdminDashboard />} />
          <Route path='profile' element={<AdminProfile
            setBloodbankUpdate={setBloodbankUpdate}
            bloodbankUpdate={bloodbankUpdate}
          />} />
          <Route path='bloods' element={<AdminAllBloods />} />
          <Route path='blood-banks' element={<BloodBanks />} />
          <Route path='blood-bank-details/:bloodbank_id' element={<BloodBankDetail />} />
          <Route path='donors' element={<AllDonors />} />
          <Route path='patients' element={<AllPatients />} />
          <Route path='donor-details/:donor_id' element={<DonorDetail />} />
          <Route path='patient-details/:patient_id' element={<PatientDetail />} />
          <Route path='managers' element={<AllManagers />} />
          <Route path='appoinments' element={<AllAppoinments />} />
          <Route path='change-password' element={<ChangePassword />} />
          <Route path='support' element={<Complain />} />
        </Route>

        {/* Blood Bank layout */}
        <Route path="/blood-bank" element={<BloodBankLayout bloodbankUpdate={bloodbankUpdate} />}>
          <Route path='profile' element={<BloodBankProfile
            setBloodbankUpdate={setBloodbankUpdate}
            bloodbankUpdate={bloodbankUpdate}
          />} />
          <Route path='dashboard' element={<BloodBankDashboard />} />
          <Route path='change-password' element={<ChangePassword />} />
          <Route path='bloods' element={<AllBloods />} />
          <Route path='donors' element={<BloodBankDonors />} />
          <Route path='patients' element={<BloodBankPatients />} />
          <Route path='donor-details/:donor_id' element={<BloodBankDonorDetail />} />
          <Route path='patient-details/:patient_id' element={<BloodBankPatientDetail />} />
          <Route path='events' element={<Events />} />
          <Route path='requests' element={<Requests />} />
        </Route>

      </Routes>
    </>
  )
}

export default App
