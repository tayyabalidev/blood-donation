const express = require('express')
const { createAi, requestRegisterBank, login } = require('../controllers/userController')
const { upload } = require('../midlewares/fileUploader')

const router = express.Router()
router.post('/ai', createAi)



// POST || request for bank registration
router.post('/register_bloodbank', upload.single('profile_url'), requestRegisterBank)

// POST || login blood bank

router.post('/login', login)



module.exports = router