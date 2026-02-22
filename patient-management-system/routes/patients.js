const express = require('express');
const router = express.Router();
const mongoose = require('mongoose');
const Patient = require('../models/Patient');

// Create a new patient
router.post('/', async (req, res) => {
    try {
        const { patientId, name, nic, dob, address, previousCaseHistory } = req.body;

        // Calculate initial age based on dob
        const birthDate = new Date(dob);
        const today = new Date();
        let age = today.getFullYear() - birthDate.getFullYear();
        const m = today.getMonth() - birthDate.getMonth();
        if (m < 0 || (m === 0 && today.getDate() < birthDate.getDate())) {
            age--;
        }

        const patient = new Patient({
            patientId,
            name,
            nic,
            dob,
            age,
            address,
            previousCaseHistory: previousCaseHistory || []
        });

        const savedPatient = await patient.save();
        res.status(201).json(savedPatient);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
});

// Update patient address
router.patch('/:id/address', async (req, res) => {
    try {
        const { address } = req.body;
        if (!address) {
            return res.status(400).json({ message: 'Address is required' });
        }

        // Allow updating by internal _id or custom patientId
        const patientUrlId = req.params.id;
        let query = mongoose.isValidObjectId(patientUrlId)
            ? { _id: patientUrlId }
            : { patientId: patientUrlId };

        const updatedPatient = await Patient.findOneAndUpdate(
            query,
            { address },
            { new: true, runValidators: true }
        );

        if (!updatedPatient) {
            return res.status(404).json({ message: 'Patient not found' });
        }

        res.json(updatedPatient);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
});

module.exports = router;
