const express = require("express");
const appointmentRouter = express.Router();
const appointmentController = require("../controllers/appointmentController.js");
const {appointmentDelete} = require("../controllers/appointmentController");


appointmentRouter.get('/getAllAppointments', appointmentController.allAppointmentsGet)
appointmentRouter.post('/setAppointment', appointmentController.addAppointmentPost)
appointmentRouter.delete('/deleteAppointment/:id', appointmentDelete)

module.exports = appointmentRouter;