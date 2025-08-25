const mongoose = require('mongoose');

const uploadedFileSchema = new mongoose.Schema({
    registration: {
        type: String,
        required: true,
    },
    vehicleInsurance: {
        type: String,
        required: true,
    },
    pollutionCertificate: {
        type: String,
        required: true,
    },
    uploadDate: {
        type: Date,
        default: Date.now,
    },
    userId: { // Reference to the user who uploaded the files
        type: mongoose.Schema.Types.ObjectId,
        ref: 'users',
    }
});

const UploadedFile = mongoose.model('UploadedFile', uploadedFileSchema);

module.exports = UploadedFile;
