const express = require('express')
const {
    getAllPatients,
    getAllDonors,
    getSingleDonor,
    getSinglePatient,
    deleteSinglePatient,
    deleteSingleDonor,
    rejectDonorRequest,
    rejectPatientRequest,
    sendScheduleToDonor,
    donationCompleted,
    sendScheduleToPatient,
    completePatientProcess,
    getAllBloods,
    getAllEvents,
    deleteSingleEvent,
    getDonorHistory,
    getPatientHistory,
    deleteSingleBlood,
    getDashboardData,
    updateBloodbank
} = require('../controllers/bloodBankController')
const { authenticateToken } = require('../midlewares/authentication')
const { upload } = require('../midlewares/fileUploader')

const router = express.Router()



// GET || Get all patients of particular bloodbank
router.get('/patients', authenticateToken, getAllPatients)

// GET || Get single patient of particular bloodbank
router.get('/patient/:patient_id', authenticateToken, getSinglePatient)

// GET || Get all donors of particular bloodbank
router.get('/donors', authenticateToken, getAllDonors)

// GET || Get single donors of particular bloodbank
router.get('/donor/:donor_id', authenticateToken, getSingleDonor)

// DELETE || Delete single patient
router.delete('/patient/:patient_id', authenticateToken, deleteSinglePatient)

// DELETE || Delete single donor
router.delete('/donor/:donor_id', authenticateToken, deleteSingleDonor)

// POST || Reject request of donor
router.post('/reject-donor', authenticateToken, rejectDonorRequest)

// POST || Reject request of patient
router.post('/reject-patient', authenticateToken, rejectPatientRequest)

// POST || send mail to donor of schedule to donate blood
router.post('/donor/send_schedule', authenticateToken, sendScheduleToDonor)

// PUT || complete donation process
router.put('/donor/complete_process', authenticateToken, donationCompleted)

// POST || send schedule to patient to get blood
router.post('/patient/send_schedule', authenticateToken, sendScheduleToPatient)

// PUT || Complete patient process
router.put('/patient/complete_process', authenticateToken, completePatientProcess)

// GET || Get all bloods
router.get('/bloods', authenticateToken, getAllBloods)

// GET || delete single blood
router.delete('/blood/:blood_id', authenticateToken, deleteSingleBlood)

// GET || Get all events
router.get('/events', authenticateToken, getAllEvents)

// DELETE || Delete single event
router.delete('/event/:event_id', authenticateToken, deleteSingleEvent)

// GET || GET donor history
router.post('/donor_history', authenticateToken, getDonorHistory)

// GET || GET patient history
router.post('/patient_history', authenticateToken, getPatientHistory)

// GET || Get dashboard data
router.get('/dashboard', authenticateToken, getDashboardData)

// PUT || update bloodbank profile
router.put('/update-profile', authenticateToken, upload.single('profile_url'), updateBloodbank)

module.exports = router