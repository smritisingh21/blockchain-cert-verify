const express = require('express')
const certificateRoutes = require('./routes/certificate.routes')
const verifyRoutes = require('./routes/verify.routes')

const app = express()
app.use(express.json())

app.use('/api/certificates', certificateRoutes)
app.use('/api/verify', verifyRoutes)

module.exports = app
