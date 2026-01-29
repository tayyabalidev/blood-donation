const express = require('express')
const cors = require('cors')
const dotenv = require('dotenv')
const connectDB = require('./config/db')
const colors = require('colors')
const userRoutes = require('./routes/userRoutes')
const adminRoutes = require('./routes/adminRoutes')
const guestRoutes = require('./routes/guestRoutes')
const bloodbankRoutes = require('./routes/bloodbankRoutes')
const accountRoutes = require('./routes/accountRoutes')


const app = express()
dotenv.config()
connectDB()
app.use(cors())
app.use(express.json())

app.use('/api/auth', userRoutes)
app.use('/api/admin', adminRoutes)
app.use('/api/bloodbank', bloodbankRoutes)
app.use('/api/account', accountRoutes)
app.use('/api', guestRoutes)

const server = app.listen(process.env.PORT, () => {
    console.log(`server started on port ${process.env.PORT}`.bgWhite.italic.black)
})