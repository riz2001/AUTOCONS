const mongoose = require('mongoose');

// Define the schema for duplicate RC issuance
const duplicateRCSchema = new mongoose.Schema({
    userId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'users',
        required: true
      },
    registrationCertificate: {
        type: String,
        required: true,
    },
    newspaperAdvertisement: {
        type: String,
        required: true,
    },
    aadhaar: {
        type: String,
        required: true,
    },
    uploadDate: {
        type: Date,
        default: Date.now, // Automatically set the date to now when files are uploaded
    },
});

// Create the model from the schema
const DuplicateRC = mongoose.model('DuplicateRC', duplicateRCSchema);

// Export the model
module.exports = DuplicateRC;
