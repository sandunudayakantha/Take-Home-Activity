const mongoose = require('mongoose');

const AppointmentSchema = new mongoose.Schema({
    patientId: { type: String, ref: 'Patient', required: true },
    date: { type: String, required: true }, // Format: YYYY-MM-DD
    time: { type: String, required: true }, // Format: HH:MM
    doctorName: { type: String, required: true }
}, { timestamps: true });

module.exports = mongoose.model('Appointment', AppointmentSchema);
