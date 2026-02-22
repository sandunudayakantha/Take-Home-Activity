const express = require('express');
const router = express.Router();
const mongoose = require('mongoose');
const Appointment = require('../models/Appointment');
const Patient = require('../models/Patient');

// Check doctor's availability
router.get('/availability', async (req, res) => {
    try {
        const { doctorName, date, time } = req.query;

        if (!doctorName || !date || !time) {
            return res.status(400).json({ message: 'doctorName, date, and time are required query parameters' });
        }

        const existingAppointment = await Appointment.findOne({ doctorName, date, time });

        if (existingAppointment) {
            return res.json({ available: false, message: 'Doctor is already booked at this time' });
        }

        res.json({ available: true, message: 'Doctor is available' });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// Add new appointment
router.post('/', async (req, res) => {
    try {
        const { patientId, date, time, doctorName } = req.body;

        // Check availability first
        const existingAppointment = await Appointment.findOne({ doctorName, date, time });
        if (existingAppointment) {
            return res.status(400).json({ message: 'Doctor is not available at this time' });
        }

        // Checking if the patient exists by their custom ID or Mongo _id
        let query = mongoose.isValidObjectId(patientId)
            ? { _id: patientId }
            : { patientId: patientId };

        const patientExists = await Patient.findOne(query);
        if (!patientExists) {
            return res.status(404).json({ message: 'Patient not found. Please provide a valid patientId' });
        }

        const appointment = new Appointment({
            patientId,
            date,
            time,
            doctorName
        });

        const savedAppointment = await appointment.save();
        res.status(201).json(savedAppointment);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
});

// Cancel appointment
router.delete('/:id', async (req, res) => {
    try {
        const deletedAppointment = await Appointment.findByIdAndDelete(req.params.id);

        if (!deletedAppointment) {
            return res.status(404).json({ message: 'Appointment not found' });
        }

        res.json({ message: 'Appointment cancelled successfully', appointment: deletedAppointment });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

module.exports = router;
