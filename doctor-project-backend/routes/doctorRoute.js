import express from 'express';
import { doctorList, loginDoctor, appointmentsDoctor, markAppointment, cancelAppointment, doctorDashboard, doctorProfile, updateProfile } from '../controllers/doctorController.js';
import authDoctor from '../middleware/authDoctor.js';

const doctorRouter = express.Router();

doctorRouter.get('/list', doctorList);
doctorRouter.post('/login', loginDoctor);
doctorRouter.get('/appointments', authDoctor, appointmentsDoctor);
doctorRouter.post('/complete-appointment', authDoctor, markAppointment);
doctorRouter.post('/cancel-appointment', authDoctor, cancelAppointment);
doctorRouter.post('/cancel-appointment', authDoctor, cancelAppointment);
doctorRouter.get('/dashboard', authDoctor, doctorDashboard);
doctorRouter.get('/profile', authDoctor, doctorProfile);
doctorRouter.post('/update-profile', authDoctor, updateProfile);

export default doctorRouter;