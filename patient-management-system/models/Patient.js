const mongoose = require('mongoose');

const PatientSchema = new mongoose.Schema({
    patientId: { type: String, required: true, unique: true },
    name: { type: String, required: true },
    nic: { type: String, required: true, unique: true },
    dob: { type: Date, required: true },
    age: { type: Number, required: true },
    address: { type: String, required: true },
    previousCaseHistory: [{ type: String }]
}, { timestamps: true });

module.exports = mongoose.model('Patient', PatientSchema);
