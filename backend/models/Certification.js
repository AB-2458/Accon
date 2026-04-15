const mongoose = require('mongoose');

const CertificationSchema = new mongoose.Schema({
  title: { type: String, required: true },
  issuer: { type: String },
  logo: { type: String },
  year: { type: String }
}, { timestamps: true });

module.exports = mongoose.model('Certification', CertificationSchema);
