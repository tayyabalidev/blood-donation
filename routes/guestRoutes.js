const express = require('express')
const { applyAsDonor, applyAsPatient, submitComplain, getActiveApprovedBloodbanks, getBloodbanksLocations } = require('../controllers/guestController')
const { upload } = require('../midlewares/fileUploader')

const router = express.Router()



// POST || Apply for blood donation
router.post('/apply_donor', upload.single('profile_url'), applyAsDonor)

// POST || Request for getting blood as patient
router.post('/apply_patient', upload.single('profile_url'), applyAsPatient)

// POST || Submit complain to admin

router.post('/submit_complain', submitComplain)

// GET || Get all available banks
router.get('/blood_banks', getActiveApprovedBloodbanks)

// GET || Get all banks locations
router.get('/locations', getBloodbanksLocations)


module.exports = router