const cron = require('node-cron');
const Patient = require('../models/Patient');

// Run every day at midnight
const startAgeUpdaterJob = () => {
    cron.schedule('0 0 * * *', async () => {
        console.log('Running daily age updater job...');
        try {
            const today = new Date();

            const patients = await Patient.find();
            let updatedCount = 0;

            for (const patient of patients) {
                if (
                    patient.dob &&
                    patient.dob.getDate() === today.getDate() &&
                    patient.dob.getMonth() === today.getMonth()
                ) {
                    patient.age += 1;
                    await patient.save();
                    updatedCount++;
                }
            }
            console.log(`Successfully updated ages for ${updatedCount} patients.`);
        } catch (error) {
            console.error('Error updating patient ages:', error);
        }
    });
};

module.exports = startAgeUpdaterJob;
