const express = require('express')
const {
    approveBankregisterRequest,
    addManager,
    getBloodBanks,
    rejectBloodBankRequest,
    getSingleBloodBank,
    getAllComplaints,
    deleteSingleComplain,
    deleteAllComplains,
    complainResponse,
    inActiveManager,
    getAllManagers,
    getAllPatients,
    getSinglePatient,
    getAllDonors,
    getSingleDonor,
    deleteSingleBank,
    deleteSinglePatient,
    deleteSingleDonor,
    getAllBloodsAdmin,
    makeAppoinmentBloodBank,
    getAllAppoinments,
    getAllDonorsOfBloodBank,
    getAllPatientsOfBloodBank,
    inActiveBloodBank,
    getDonorHistory,
    getPatientHistory,
    deleteManager,
    deleteSingleAppoinment,
    activeManager,
    getDashboardData,
    updateAdmin,
    updateComplain,
} = require('../controllers/adminController')
const { authenticateToken } = require('../midlewares/authentication')
const { upload } = require('../midlewares/fileUploader')

const router = express.Router()

// POST || make appoinment with blood bank
router.post('/bloodbank/make_appoinment', authenticateToken, makeAppoinmentBloodBank)

// POST || approve request for bank registration
router.post('/register_bloodbank/:bloodbank_id', authenticateToken, approveBankregisterRequest)

// POST || reject request of blood bank registration
router.post('/register_bloodbank/reject/:bloodbank_id', authenticateToken, rejectBloodBankRequest)

// POST || add manager 
router.post('/add_manager', authenticateToken, addManager)

// GET || Fetch all blood banks
router.get('/bloodbanks', authenticateToken, getBloodBanks)

// GET || Get single  blood bank
router.get('/bloodbank/:bloodbank_id', authenticateToken, getSingleBloodBank)

// POST || block/ inactivate bloodbank
router.get('/bloodbank/:bloodbank_id/in_activate', authenticateToken, inActiveBloodBank)

// GET || Get single  blood bank donors
router.get('/bloodbank/:bloodbank_id/donors', authenticateToken, getAllDonorsOfBloodBank)

// GET || Get single  blood bank patients
router.get('/bloodbank/:bloodbank_id/patients', authenticateToken, getAllPatientsOfBloodBank)

// GEt || Get all complaints
router.get('/complaints', authenticateToken, getAllComplaints)

// DELETE || Delete single complain
router.delete('/complain/:complain_id', authenticateToken, deleteSingleComplain)

// DELETE || delete all complains 
router.delete('/complains', authenticateToken, deleteAllComplains)

// POST || response to any complain
router.post('/complain/response', authenticateToken, complainResponse)

// PUT || update complain
router.put('/complain/update', authenticateToken, updateComplain)

// POST || in_activate manager
router.post('/in_active_manager', authenticateToken, inActiveManager)

// POST || in_activate manager
router.post('/active_manager', authenticateToken, activeManager)


// DELETE || Delete manager
router.delete('/manager/:manager_id', authenticateToken, deleteManager)

// GET || get all managers
router.get('/managers', authenticateToken, getAllManagers)

// GET || get all patients 
router.get('/patients', authenticateToken, getAllPatients)

// GET || get single patient
router.get('/patient/:patient_id', authenticateToken, getSinglePatient)

// GET || get all donors 
router.get('/donors', authenticateToken, getAllDonors)

// GET || get Single donor 
router.get('/donor/:donor_id', authenticateToken, getSingleDonor)


// DELETE ||  Delete Single Bank
router.delete('/bloodbank/:bloodbank_id', authenticateToken, deleteSingleBank)

// DELETE || Delete Single patient
router.delete('/patient/:patient_id', authenticateToken, deleteSinglePatient)

// DELETE || Delete Single Donor
router.delete('/donor/:donor_id', authenticateToken, deleteSingleDonor)

// GET || Get all bloods
router.get('/bloods', authenticateToken, getAllBloodsAdmin)

// GET || Get all appoinments

router.get('/appoinments', authenticateToken, getAllAppoinments)

// DELETE || Delete Single appoinment
router.delete('/appoinment/:appoinment_id', authenticateToken, deleteSingleAppoinment)

// GET || get donor history 
router.post('/donor_history', authenticateToken, getDonorHistory)

// GET || Get patient history
router.post('/patient_history', authenticateToken, getPatientHistory)

// GET || get dashboard details
router.get('/dashboard', authenticateToken, getDashboardData)

// PUT || update admin/ manager
router.post('/update-profile', authenticateToken, upload.single('profile_url'), updateAdmin)

module.exports = router