// models/AddressUpload.js
const mongoose = require('mongoose');

const AddressUploadSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'users',
    required: true
  },
  registrationCertificate: String,
  aadhaar: String,
  form33: String,
  vehicleInsurance: String,
  uploadedAt: {
    type: Date,
    default: Date.now
  }
});

module.exports = mongoose.model('AddressUpload', AddressUploadSchema);
