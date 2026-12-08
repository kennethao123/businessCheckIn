const express = require("express");
const appointmentRouter = express.Router();
const appointmentController = require("../controllers/appointmentController.js");


appointmentRouter.get('/getAllAppointments', appointmentController.allAppointmentsGet)
appointmentRouter.post('/setAppointment', appointmentController.addAppointmentPost)

module.exports = appointmentRouter;