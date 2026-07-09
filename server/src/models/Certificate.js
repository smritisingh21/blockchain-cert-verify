const mongoose = require('mongoose')

const CertificateSchema = new mongoose.Schema({
  name: String,
  hash: String,
  issuedAt: Date
})

module.exports = mongoose.model('Certificate', CertificateSchema)
