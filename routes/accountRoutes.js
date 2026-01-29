const express = require('express');
const { authenticateToken } = require('../midlewares/authentication');
const { changePassword, deleteAccount } = require('../controllers/accountController');

const router = express.Router()

// POST || Change password

router.post('/change-password', authenticateToken, changePassword)

// DELETE || Delete account
router.delete('/delete-account', authenticateToken, deleteAccount)

module.exports = router